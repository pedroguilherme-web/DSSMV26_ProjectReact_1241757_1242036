import {
  FETCH_ACTIVITIES,
  CREATE_ACTIVITY,
  UPDATE_ACTIVITY,
  DELETE_ACTIVITY,
} from './actionTypes';

// Each action carries its data in payload.
export const fetchActivities = (activities) => ({
  type: FETCH_ACTIVITIES,
  payload: activities,
});

export const createActivity = (activity) => ({
  type: CREATE_ACTIVITY,
  payload: activity,
});

export const updateActivity = (activity) => ({
  type: UPDATE_ACTIVITY,
  payload: activity,
});

export const deleteActivity = (id) => ({
  type: DELETE_ACTIVITY,
  payload: id,
});
