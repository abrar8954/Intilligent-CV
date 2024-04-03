import { ADD_ACTIVITIES, ADD_AWARDS, ADD_COVER_LETTER_DETAILS, ADD_EDUCATION_DETAILS, ADD_EDUCATION_ITEM, ADD_EDUCATION_ITEM_DETAILS, ADD_EXPERIENCE_DETAILS, ADD_INTERESTS, ADD_LANGUAGES, ADD_MORE_SECTIONS, ADD_NOT_LOGGEDIN_USER_INFO, ADD_OBJECTIVE, ADD_OBJECTIVE_DETAILS, ADD_PERSONAL_DETAILS, ADD_PROJECTS, ADD_REARRANGE_DETAILS, ADD_REFERENCE_DETAILS, ADD_SKILLS, EDUCATION_ITEM_DETAILS, FETCH_RESUME_DATA, REMOVE_ACTIVITIES_DETAILS_ITEM, REMOVE_AWARDS_DETAILS_ITEM, REMOVE_EDUCATION_DETAILS_ITEM, REMOVE_EDUCATION_ITEM, REMOVE_EXPERIENCE_DETAILS_ITEM, REMOVE_INTERESTS_DETAILS_ITEM, REMOVE_LANGUAGES_DETAILS_ITEM, REMOVE_OBJECTIVE, REMOVE_PROJECT_DETAILS_ITEM, REMOVE_REFERENCE_DETAILS_ITEM, REMOVE_SKILL_DETAILS_ITEM, UPDATE_EXPERIENCE_DETAILS, UPDATE_OBJECTIVE_DETAILS, UPDATE_PROJECTS_DETAILS } from "./actionType";
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

export function reload() {
    return ((dispatch) => {

        dispatch(fetchresumeData());
    })
}


export function fetchresumeData() {
    return ((dispatch) => {


        firestore().collection("recentResume")
            .doc(auth()?.currentUser?.uid)
            .collection("recentResume")
            .get()
            .then((snapshot) => {

                const resumeData = snapshot.docs.map(doc => {
                    const data = doc.data();
                    const id = doc.id;
                    return { id, ...data }
                })
                console.log('resumeData: ', resumeData);
                dispatch({ type: FETCH_RESUME_DATA, resumeData })
            })
    })
}

export const addObjective = data => ({
    type: ADD_OBJECTIVE,
    payload: data
})

export const deleteObjective = index => ({
    type: REMOVE_OBJECTIVE,
    payload: index
})


export const addEducationItem = data => ({
    type: ADD_EDUCATION_ITEM,
    payload: data
})

export const deleteEducationItem = index => ({
    type: REMOVE_EDUCATION_ITEM,
    payload: index
})


export const addPersonalDetails = data => ({
    type: ADD_PERSONAL_DETAILS,
    personalDetails: data
})

export const addEducDetails = data => ({
    type: ADD_EDUCATION_DETAILS,
    education: data
})

export const addExpDetails = data => ({
    type: ADD_EXPERIENCE_DETAILS,
    experience: data
})

export const addSkills = data => ({
    type: ADD_SKILLS,
    skills: data
})

export const addReferenceDetails = data => ({
    type: ADD_REFERENCE_DETAILS,
    reference: data
})

export const addProjects = data => ({
    type: ADD_PROJECTS,
    projects: data
})

export const addCoverLetterDetails = data => ({
    type: ADD_COVER_LETTER_DETAILS,
    coverLetter: data
})

export const addMoreSections = data => ({
    type: ADD_MORE_SECTIONS,
    addMoreSection: data
})

export const addObjectiveDetails = data => ({
    type: ADD_OBJECTIVE_DETAILS,
    objective: data
})

export const addRearrangeDetails = data => ({
    type: ADD_REARRANGE_DETAILS,
    rearrange: data
})

export const deleteEducationDetailsItem = index => ({
    type: REMOVE_EDUCATION_DETAILS_ITEM,
    payload: index
})

export const deleteExperienceDetailsItem = index => ({
    type: REMOVE_EXPERIENCE_DETAILS_ITEM,
    payload: index
})

export const deleteSkillDetailsItem = index => ({
    type: REMOVE_SKILL_DETAILS_ITEM,
    payload: index
})

export const deleteReferenceDetailsItem = index => ({
    type: REMOVE_REFERENCE_DETAILS_ITEM,
    payload: index
})

export const deleteProjectDetailsItem = index => ({
    type: REMOVE_PROJECT_DETAILS_ITEM,
    payload: index
})

export const addEducationItemDetails = data => ({
    type: ADD_EDUCATION_ITEM_DETAILS,
    educationItem: data
})

export const updateObjectiveDetails = data => ({
    type: UPDATE_OBJECTIVE_DETAILS,
    objective: data
})

export const updateExperienceDetails = data => ({
    type: UPDATE_EXPERIENCE_DETAILS,
    experience: data
})

export const updateProjectsDetails = data => ({
    type: UPDATE_PROJECTS_DETAILS,
    projects: data
})

export const addInterest = data => ({
    type: ADD_INTERESTS,
    interests: data
})

export const addActivities = data => ({
    type: ADD_ACTIVITIES,
    activities: data
})

export const addAwards = data => ({
    type: ADD_AWARDS,
    awards: data
})

export const addLangs = data => ({
    type: ADD_LANGUAGES,
    langs: data
})

export const deleteInterestDetailsItem = index => ({
    type: REMOVE_INTERESTS_DETAILS_ITEM,
    payload: index
})

export const deleteActivitiesDetailsItem = index => ({
    type: REMOVE_ACTIVITIES_DETAILS_ITEM,
    payload: index
})

export const deleteAwardsDetailsItem = index => ({
    type: REMOVE_AWARDS_DETAILS_ITEM,
    payload: index
})

export const deleteLangsDetailsItem = index => ({
    type: REMOVE_LANGUAGES_DETAILS_ITEM,
    payload: index
})

export const addNotLoggedInUsers = data => ({
    type: ADD_NOT_LOGGEDIN_USER_INFO,
    notLoggedInUsers: data
    
})






