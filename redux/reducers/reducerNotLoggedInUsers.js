import { ADD_NOT_LOGGEDIN_USER_INFO, ADD_OBJECTIVE, ADD_OBJECTIVE_DETAILS, ADD_PERSONAL_DETAILS, ADD_PROJECTS, ADD_REARRANGE_DETAILS, ADD_REFERENCE_DETAILS, ADD_SKILLS, REMOVE_ACTIVITIES_DETAILS_ITEM, REMOVE_AWARDS_DETAILS_ITEM, REMOVE_EDUCATION_DETAILS_ITEM, REMOVE_EXPERIENCE_DETAILS_ITEM, REMOVE_INTERESTS_DETAILS_ITEM, REMOVE_LANGUAGES_DETAILS_ITEM, REMOVE_OBJECTIVE, REMOVE_PROJECT_DETAILS_ITEM, REMOVE_REFERENCE_DETAILS_ITEM, REMOVE_SKILL_DETAILS_ITEM, UPDATE_EXPERIENCE_DETAILS, UPDATE_OBJECTIVE_DETAILS, UPDATE_PROJECTS_DETAILS } from "../actionType";


const initialState = {
    // notLoggedInUsers: [],
    notLoggedInUsers: {
    //    userToken: '',
        image: '',
    
    },

}


export default reducerNotLoggedInUsers = (state = initialState, action) => {
    switch (action.type) {
        case ADD_NOT_LOGGEDIN_USER_INFO:
            console.log('state.notLoggedInUsers: ', action.notLoggedInUsers);
            return {
                ...state,
                notLoggedInUsers: action.notLoggedInUsers
                // notLoggedInUsers: [...state.notLoggedInUsers, action.notLoggedInUsers]
            }

        default:
            return state;
    }
}
