import { create, type StateCreator } from "zustand";
import { createJSONStorage } from "zustand/middleware";
import { persist } from "zustand/middleware";

interface IActions {
  increment: () => void;
  decrement: () => void;
}

interface IinitialState {
  count: number;
}
interface ICounterStore extends IinitialState, IActions {}

const initialState: IinitialState = {
  count: 0,
};

interface ICounterStore {
  increment: () => void;
  decrement: () => void;
  count: number;
}

const counterStore: StateCreator<ICounterStore> = (set) => ({
  ...initialState,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
});

const useCounterStore = create<ICounterStore>()(
  persist(counterStore, {
    name: "counter-storage",
    storage: createJSONStorage(() => localStorage),
  })
);

export const useCount = () => useCounterStore((state) => state.count);
export const incrementCount = () => useCounterStore.getState().increment();
export const decrementCount = () => useCounterStore.getState().decrement();
