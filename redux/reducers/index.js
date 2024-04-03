import { combineReducers } from "redux";
import reducerFirebase from "./reducerFirebase";
import reducerSections from "./reducerSections";
import reducerNotLoggedInUsers from "./reducerNotLoggedInUsers";

const rootReducer = combineReducers({ reducerFirebase, reducerSections, reducerNotLoggedInUsers });

export default rootReducer;