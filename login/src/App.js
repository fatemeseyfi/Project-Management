
import { Route, Routes } from "react-router-dom";
import { Home } from "./components/Home";
import LoginForm from "./components/Login/LoginForm";
import SignUp from "./components/SignUp/SignUp";
import Email from "./components/Email/Email"
import Verify from "./components/VerificationCode/Verify"
import NewPass from "./components/NewPass/NewPass"
import SuccessPass from "./components/NewPass/SuccessPass"
import AddMember from "./components/AddMember/AddMember";
import CreateProject from "./components/CreateProject/CreateProject";
import ProfileView from "./components/ProfileView/ProfileView";
import ProfileEdit from "./components/ProfileView/ProfileEdit";
import ProjectInfoView from "./components/Project Info View/ProjectInfoView";
import AddPhase from "./components/Project Info View/Add New Phase/AddPhase";
import PhaseEdit from "./components/Project Info View/Phase Edit/PhaseEdit";
import AddRequirement from "./components/Project Info View/Requirements/Add Requirement/AddRequirement";
import EditReq from "./components/Project Info View/Requirements/Edit Requirement/EditReq";
import Member from "./components/Project Info View/Member/Member";

export default function App() {
	return (
		<div>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/login" element={<LoginForm />} />
				<Route path="/signup" element={<SignUp />} />
				<Route path="/email" element={<Email/>}/>
				<Route path="/verify" element={<Verify/>}/>
				<Route path="/newpass" element={<NewPass/>}/>
				<Route path="/successpass" element={<SuccessPass/>}/>
				<Route path="/addmember" element={<AddMember/>}/>
				<Route path="/createproject" element={<CreateProject/>}/>
				<Route path="/profileview" element={<ProfileView/>}/>
				<Route path="/profileedit" element={<ProfileEdit/>}/>
				<Route path="/projectinfoview" element={<ProjectInfoView/>}/>
				<Route path="/phaseedit" element={<PhaseEdit/>}/>
				<Route path="/member" element={<Member/>}/>
				<Route path="/editReq" element={<EditReq/>}/>
			</Routes>
		</div>
	);
}

