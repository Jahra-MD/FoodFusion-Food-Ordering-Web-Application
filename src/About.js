import UserClass from './UserClass';
import UserContext from './utils/UserContext';

const About = () => {
    return (
        <div>   About Us Page
            <div>Logged in user: <UserContext.Consumer>
                {({loggedInUser}) => (
                    <span>{loggedInUser}</span>
                )}
                </UserContext.Consumer></div>
        <UserClass name="First" location="Hyderabad" />
        </div>
    );
}

export default About;