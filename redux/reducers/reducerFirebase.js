import { FETCH_RESUME_DATA } from "../actionType";

const initialState = {
    resumeData: [],
}

export default reducerFirebase= (state = initialState, action) => {
    switch (action.type) {
        case FETCH_RESUME_DATA:
            return {
                ...state,
                resumeData: action.resumeData
            }
        default:
            return state;
    }
}