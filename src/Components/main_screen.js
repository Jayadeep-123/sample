import "../Styles/main_screen.css";
import Navbar from "./navbar";
import { Routes, Route } from "react-router-dom";
import StudentProfileCard from "./Student-profile-card";
import StudentRightContent from "./Student-Right-content";
import StudentProfile from "./student-profile-page";
import PaymentPage from "./PaymentPage";

const MainScreen = () => {
  return (
    <div className="mainScreen">
     
        <StudentProfileCard />
    
    <div className="innerScreen">
        <div className="innerScreen1">
        <Navbar/> 
        
          <Routes>
            <Route path="/" element={<div style={{ background: "#fff"}}></div>} />
            <Route path="/student-profile" element= {<StudentProfile/>} />
            <Route path="/payments" element={<PaymentPage/> } />
            <Route path="/transport" element={<h2>This is Transport Page</h2>} />
            <Route path="/academics" element={<h2>This is Academics Page</h2>} />
            <Route path="/alerts" element={<h2>This is Alerts Page</h2>} />
            <Route path="/history" element={<h2>This is History Page</h2>} />
            <Route path="/roomallotmemt" element={<h2>This is Room Allotment Page</h2>} />
            <Route path="/issueforms" element={<h2>This is Issue Forms Page</h2>} />
            <Route path="/certificates" element={<h2>This is Certificates Page</h2>} />
          </Routes>
          </div>
          
          <StudentRightContent/>
        
        </div>
      </div>

   
      
   
  );
};

export default MainScreen;
