import * as yup from 'yup'


const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/
const socialLinksRegex = '^(http|https)://'


export default {
    personalDetailsValidationSchema: yup.object().shape({
        email: yup
            .string()
            .email("Please enter valid email")
            .required('Email Address is Required'),

        reqJob: yup.string()
            .min(2, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("Your job is required"),

        phone: yup.string()
            .required("Phone number is required")
            .matches(phoneRegExp, 'Phone number is not valid')
            .min(5, "too short")
            .max(11, "too long"),

        name: yup.string()
            .min(2, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("Your name is required"),

        linkface: yup.string()
            .matches(socialLinksRegex, 'Link is not valid'),

        linkgith: yup.string()
            .matches(socialLinksRegex, 'Link is not valid'),

        linkinst: yup.string()
            .matches(socialLinksRegex, 'Link is not valid'),

        linklinke: yup.string()
            .matches(socialLinksRegex, 'Link is not valid'),

        linktwit: yup.string()
            .matches(socialLinksRegex, 'Link is not valid'),

    }),

    educValidationSchema: yup.object().shape({
        course: yup.string()
            .min(2, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("Course is required"),

        school: yup.string()
            .min(2, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("School is required"),

        grade: yup.string()
            .min(2, "Mininum 2 characters")
            .max(20, "Too Long")
            .required("Grade is required"),

        startDate: yup.string()
            .min(2, "Mininum 2 characters")
            .max(20, "Too Long")
            .required("Start Date is required"),

        endDate: yup.string()
            .min(2, "Mininum 2 characters")
            .max(20, "Too Long")
            .required("End Date is required"),

    }),

    expValidationSchema: yup.object().shape({
        compName: yup.string()
            .min(2, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("Company Name is required"),

        jobTitle: yup.string()
            .min(2, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("Job Title is required"),

        startDate: yup.string()
            .min(2, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("Start Date is required"),

        endDate: yup.string()
            .min(2, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("End Date is required"),

        details: yup.string()
            .min(20, "Mininum 20 characters")
            .required("Details is required"),


    }),

    objValidationSchema: yup.object().shape({
        paraObjective: yup.string()
            .min(20, "Mininum 20 characters")
            .required("Objective is required"),


    }),

    projValidationSchema: yup.object().shape({
        title: yup.string()
            .min(2, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("Title is required"),

        desc: yup.string()
            .min(20, "Mininum 20 characters")
            .required("Description is required"),


    }),

   refValidationSchema: yup.object().shape({
        email: yup
            .string()
            .email("Please enter valid email")
            .required('Email Address is Required'),

        jobTitle: yup.string()
            .min(2, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("Your job is required"),

        phone: yup.string()
            .required("Phone number is required")
            .matches(phoneRegExp, 'Phone number is not valid')
            .min(5, "too short")
            .max(11, "too long"),

        refreeNme: yup.string()
            .min(2, "Mininum 2 characters")
            .max(50, "Too Long")
            .required("Refree name is required"),

        compNme: yup.string()
            .min(2, "Mininum 2 characters")
            .max(20, "Too Long")
            .required("Company Name is required"),

    }),

    skillValidationSchema: yup.object().shape({
        skill: yup.string()
            .min(5, "Mininum 5 characters")
            .max(50, "Too Long")
            .required("Skill is required"),


    }),

    coLetterValidationSchema: yup.object().shape({
        detail: yup.string()
            .min(20, "Mininum 20 characters")
            .required("Letter Text is required"),


    }),

    activtsValidationSchema: yup.object().shape({
        activts: yup.string()
            .min(5, "Mininum 5 characters")
            .max(50, "Too Long")
            .required("Activity is required"),


    }),

    awrdsValidationSchema: yup.object().shape({
        awrds: yup.string()
            .min(5, "Mininum 5 characters")
            .max(50, "Too Long")
            .required("Awards and Achiements details is required"),


    }),

    intrstValidationSchema: yup.object().shape({
        interest: yup.string()
            .min(5, "Mininum 5 characters")
            .max(50, "Too Long")
            .required("Interest is required"),


    }),

   langsValidationSchema: yup.object().shape({
        langs: yup.string()
            .min(5, "Mininum 5 characters")
            .max(50, "Too Long")
            .required("Language is required"),


    })

}


