import {
  FETCH_ACTIVITIES,
  CREATE_ACTIVITY,
  UPDATE_ACTIVITY,
  DELETE_ACTIVITY,
  SPORT_TYPES,
} from '../actions/actionTypes';

export const initialState = {
  activities: [
    { id: '1', type: SPORT_TYPES.RUN, distanceKm: 5, durationMinutes: 30, date: '2026-12-01' },
    { id: '2', type: SPORT_TYPES.CYCLE, distanceKm: 20, durationMinutes: 60, date: '2026-11-30' },
  ],
};

// Every operation returns new state and activity-list references.
export default function activityReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_ACTIVITIES:
      return { ...state, activities: action.payload };
    case CREATE_ACTIVITY:
      return { ...state, activities: [...state.activities, action.payload] };
    case UPDATE_ACTIVITY:
      return {
        ...state,
        activities: state.activities.map((activity) =>
          activity.id === action.payload.id
            ? { ...activity, ...action.payload }
            : activity,
        ),
      };
    case DELETE_ACTIVITY:
      return {
        ...state,
        activities: state.activities.filter((activity) => activity.id !== action.payload),
      };
    default:
      return state;
  }
}
