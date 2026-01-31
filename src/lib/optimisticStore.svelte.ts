type Mutate<T> = (
  newData: T,
  persist: (data: T) => Promise<T>,
) => Promise<void>;

export type State<T, M = object, D = object> =
  | { status: "loading" }
  | { status: "error"; error: Error }
  | ({
      status: "ready";
      data: T;
      updating: boolean;
      syncing: boolean;
      error: string | null;
    } & M &
      D);

export class Store<
  T,
  M extends Record<string, unknown> = Record<string, never>,
  D extends Record<string, unknown> = Record<string, never>,
> {
  private _state = $state<State<T>>({ status: "loading" });
  private _mutations: (data: T, mutate: Mutate<T>) => M;
  private _derived: ((data: T) => D) | undefined;

  get state(): State<T, M, D> {
    const s = this._state;
    if (s.status !== "ready") return s;
    return {
      ...s,
      ...this._mutations(s.data, (n, p) => this._mutate(n, p)),
      ...(this._derived?.(s.data) as D),
    };
  }

  private _onError?: (error: Error, previous: T) => void;
  private _onUpdate?: (data: T) => void;

  constructor(opts: {
    fetch: () => Promise<T>;
    mutations: (data: T, mutate: Mutate<T>) => M;
    derived?: (data: T) => D;
    onError?: (error: Error, previous: T) => void;
    onUpdate?: (data: T) => void;
  }) {
    this._mutations = opts.mutations;
    this._derived = opts.derived;
    this._onError = opts.onError;
    this._onUpdate = opts.onUpdate;
    opts
      .fetch()
      .then((data) => {
        this._state = {
          status: "ready",
          data,
          updating: false,
          syncing: false,
          error: null,
        };
      })
      .catch((e) => {
        this._state = {
          status: "error",
          error: e instanceof Error ? e : new Error(String(e)),
        };
      });
  }

  private async _mutate(newData: T, persist: (data: T) => Promise<T>) {
    if (this._state.status !== "ready") return;
    const previous = this._state.data;

    this._state = {
      ...this._state,
      data: newData,
      updating: true,
      error: null,
    };

    try {
      const result = await persist(newData);
      if (this._state.status === "ready") {
        this._state = { ...this._state, data: result, updating: false };
        this._onUpdate?.(result);
      }
    } catch (e) {
      const error = e instanceof Error ? e : new Error(String(e));
      if (this._state.status === "ready") {
        this._state = {
          ...this._state,
          data: previous,
          updating: false,
          error: error.message,
        };
        this._onError?.(error, previous);
      }
    }
  }
}
