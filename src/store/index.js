import React, { createContext, useContext, useReducer } from 'react';
import activityReducer, { initialState } from '../reducers/activityReducer';

const ActivityStoreContext = createContext(null);

// Provides the Flux state and dispatch function to the component tree.
export function ActivityProvider({ children }) {
  const [state, dispatch] = useReducer(activityReducer, initialState);

  return (
    <ActivityStoreContext.Provider value={{ state, dispatch }}>
      {children}
    </ActivityStoreContext.Provider>
  );
}

export function useActivityStore() {
  const store = useContext(ActivityStoreContext);
  if (!store) throw new Error('useActivityStore must be used within ActivityProvider');
  return store;
}

export default ActivityProvider;
