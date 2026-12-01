import Navbar from '../components/componentsHome/Navbar'
import {Link}from'react-router-dom'
import './Home.css'
export default function Home() {
    return (
        <>
            <Navbar></Navbar>
            <div id ='main'>
                <h1 id='welcomeToHeader'>Welcome to</h1>
                <h1 id='facultyHeader'>Faculty</h1>
                <h1 id='ofHeader'>of</h1>
                <h1 id='scienceHeader'>Science</h1>
                <div id='linksContainer'>
                    <Link to = '/login'><div class ='card' id='card1'> <h1>Sign In</h1></div></Link>
                    <Link><div class ='card' id='card2'> <h1>Create Account</h1></div> </Link>
                </div>
            </div>
            
        </>

    );

}