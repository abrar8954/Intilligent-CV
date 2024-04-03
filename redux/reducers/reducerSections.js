import { ADD_ACTIVITIES, ADD_AWARDS, ADD_COVER_LETTER_DETAILS, ADD_EDUCATION_DETAILS, ADD_EDUCATION_ITEM_DETAILS, ADD_EXPERIENCE_DETAILS, ADD_INTERESTS, ADD_LANGUAGES, ADD_MORE_SECTIONS, ADD_OBJECTIVE, ADD_OBJECTIVE_DETAILS, ADD_PERSONAL_DETAILS, ADD_PROJECTS, ADD_REARRANGE_DETAILS, ADD_REFERENCE_DETAILS, ADD_SKILLS, REMOVE_ACTIVITIES_DETAILS_ITEM, REMOVE_AWARDS_DETAILS_ITEM, REMOVE_EDUCATION_DETAILS_ITEM, REMOVE_EXPERIENCE_DETAILS_ITEM, REMOVE_INTERESTS_DETAILS_ITEM, REMOVE_LANGUAGES_DETAILS_ITEM, REMOVE_OBJECTIVE, REMOVE_PROJECT_DETAILS_ITEM, REMOVE_REFERENCE_DETAILS_ITEM, REMOVE_SKILL_DETAILS_ITEM, UPDATE_EXPERIENCE_DETAILS, UPDATE_OBJECTIVE_DETAILS, UPDATE_PROJECTS_DETAILS } from "../actionType";


const initialState = {
    personalDetails: {
        name: '',
        address: '',
        email: '',
        phone: '',
        image: '',
        reqJob: ''
    },
    education: [
        // {
        //     course: '',
        //     school: '',
        //     grade: '',
        //     year: '',
        // }
    ],
    experience: []
    /*{
        compName: '',
        jobTitle: '',
        startDate: 'false',
        endDate: 'false',
        details: '',
    }*/,
    educationItem: {
        course: '',
        school: '',
        grade: '',
        year: '',
    },
    skills: []
    //  {
    //     skillInfo: '',
    //     level: '',
    // }
    ,
    objective: {
        paraObjective: '',
        // selectedTab: null
    },
    reference: []
    // {
    //     refreeNme: '',
    //     jobTitle: '',
    //     compNme: 'false',
    //     phone: 'false',
    //     email: '',
    // }
    ,
    projects: []
    //  {
    //     title: '',
    //     desc: '',
    // }
    ,
    coverLetter: {
        detail: '',
        radioBtn: '',
        isCheck: [false, false],
    },
    addMoreSection:
    {
        interests: false,
        achievement_awards: false,
        activities: false,
        publications: false,
        languages: false,
        additionalInform: false,
        projects: true,
        reference: true,
        signature: false,
        coverLetter: true,
    },
    rearrange: [{
        key: '1',
        label: 'Objective',
    },
    {
        key: '2',
        label: 'Experience',
    },
    {
        key: '3',
        label: 'Education',
    },
    {
        key: '4',
        label: 'Skills',
    },
    {
        key: '5',
        label: 'Projects',
    },
    {
        key: '6',
        label: 'Personal Details',
    },
    {
        key: '7',
        label: 'Reference',
    }],
    interests: [],
    activities: [],
    awards: [],
    langs: []
}


export default reducerSection = (state = initialState, action) => {
    switch (action.type) {
        case ADD_PERSONAL_DETAILS:
            return {
                ...state,
                personalDetails: action.personalDetails
            }

        case ADD_EDUCATION_DETAILS:
            return {
                ...state,
                education: [...state.education, action.education]/*action.education*/
            }

        case ADD_EDUCATION_ITEM_DETAILS:
            return {
                ...state,
                educationItem: action.educationItem
            }

        case ADD_EXPERIENCE_DETAILS:
            return {
                ...state,
                experience: /*action.experience*/[...state.experience, action.experience]
            }

        case ADD_SKILLS:
            return {
                ...state,
                skills: /*action.skills*/[...state.skills, action.skills]
            }

        case ADD_OBJECTIVE_DETAILS:
            return {
                ...state,
                objective: action.objective
            }

        case ADD_REFERENCE_DETAILS:
            return {
                ...state,
                reference: /*action.reference*/[...state.reference, action.reference]
            }

        case ADD_PROJECTS:
            return {
                ...state,
                projects: /*action.projects*/[...state.projects, action.projects]
            }

        case ADD_COVER_LETTER_DETAILS:
            return {
                ...state,
                coverLetter: action.coverLetter
            }

        case ADD_MORE_SECTIONS:
            return {
                ...state,
                addMoreSection: action.addMoreSection
            }

        case ADD_REARRANGE_DETAILS:
            return {
                ...state,
                rearrange: action.rearrange
            }
        case REMOVE_EDUCATION_DETAILS_ITEM:
            console.log('state.education: ', state.education);
            const deletedArrayEdu = state.education.filter((item, index) => {
                console.log('index: ', index);
                console.log('action.payload: ', action.payload);
                return index !== action.payload;
            })
            console.log('deletedArrayEdu: ', deletedArrayEdu);
            return {
                ...state,
                education: deletedArrayEdu
            };

        case REMOVE_EXPERIENCE_DETAILS_ITEM:
            console.log('state.experience: ', state.experience);
            const deletedArrayExp = state.experience.filter((item, index) => {
                console.log('index: ', index);
                console.log('action.payload: ', action.payload);
                return index !== action.payload;
            })
            console.log('deletedArrayExp: ', deletedArrayExp);
            return {
                ...state,
                experience: deletedArrayExp
            };

        case REMOVE_REFERENCE_DETAILS_ITEM:
            console.log('state.reference: ', state.reference);
            const deletedArrayRef = state.reference.filter((item, index) => {
                console.log('index: ', index);
                console.log('action.payload: ', action.payload);
                return index !== action.payload;
            })
            console.log('deletedArrayRef: ', deletedArrayRef);
            return {
                ...state,
                reference: deletedArrayRef
            };

        case REMOVE_PROJECT_DETAILS_ITEM:
            console.log('state.projects: ', state.projects);
            const deletedArrayProj = state.projects.filter((item, index) => {
                console.log('index: ', index);
                console.log('action.payload: ', action.payload);
                return index !== action.payload;
            })
            console.log('deletedArrayProj: ', deletedArrayProj);
            return {
                ...state,
                projects: deletedArrayProj
            };

        case REMOVE_SKILL_DETAILS_ITEM:
            console.log('state.skills: ', state.skills);
            const deletedArraySkll = state.skills.filter((item, index) => {
                console.log('index: ', index);
                console.log('action.payload: ', action.payload);
                return index !== action.payload;
            })
            console.log('deletedArraySkll: ', deletedArraySkll);
            return {
                ...state,
                skills: deletedArraySkll
            };

        case UPDATE_OBJECTIVE_DETAILS:
            return {
                ...state,
                objective: { ...state.objective, paraObjective: action.objective }
            }

        case UPDATE_EXPERIENCE_DETAILS:
            return {
                ...state,
                experience: action.experience
            }

        case UPDATE_PROJECTS_DETAILS:
            return {
                ...state,
                projects: action.projects
            }

        case ADD_INTERESTS:
            return {
                ...state,
                interests: [...state.interests, action.interests]
            }

        case ADD_ACTIVITIES:
            return {
                ...state,
                activities: [...state.activities, action.activities]
            }

        case ADD_AWARDS:
            return {
                ...state,
                awards: [...state.awards, action.awards]
            }

        case ADD_LANGUAGES:
            return {
                ...state,
                langs: [...state.langs, action.langs]
            }

            case REMOVE_INTERESTS_DETAILS_ITEM:
            console.log('state.reference: ', state.reference);
            const deletedArrayInte = state.interests.filter((item, index) => {
                console.log('index: ', index);
                console.log('action.payload: ', action.payload);
                return index !== action.payload;
            })
            console.log('deletedArrayRef: ', deletedArrayRef);
            return {
                ...state,
                interests: deletedArrayInte
            };

            case REMOVE_ACTIVITIES_DETAILS_ITEM:
            console.log('state.reference: ', state.reference);
            const deletedArrayAct = state.activities.filter((item, index) => {
                console.log('index: ', index);
                console.log('action.payload: ', action.payload);
                return index !== action.payload;
            })
            console.log('deletedArrayRef: ', deletedArrayRef);
            return {
                ...state,
               activities: deletedArrayAct
            };


            case REMOVE_AWARDS_DETAILS_ITEM:
            console.log('state.reference: ', state.reference);
            const deletedArrayAwd = state.awards.filter((item, index) => {
                console.log('index: ', index);
                console.log('action.payload: ', action.payload);
                return index !== action.payload;
            })
            console.log('deletedArrayRef: ', deletedArrayRef);
            return {
                ...state,
                awards: deletedArrayAwd
            };


            case REMOVE_LANGUAGES_DETAILS_ITEM:
            console.log('state.reference: ', state.reference);
            const deletedArrayLang = state.langs.filter((item, index) => {
                console.log('index: ', index);
                console.log('action.payload: ', action.payload);
                return index !== action.payload;
            })
            console.log('deletedArrayRef: ', deletedArrayRef);
            return {
                ...state,
                langs: deletedArrayLang
            };

        default:
            return state;
    }
}
