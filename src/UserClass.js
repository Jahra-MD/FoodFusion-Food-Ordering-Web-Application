import React from 'react';
class UserClass extends React.Component {
    constructor(props) {
        super(props);
        // previosly we don't have hooks in class component so we use state in class component
        this.state = {
          userInfo :{
            name: "Dummy Name",
            location: "Default Location",
            avater_url: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
          }
       }

    }  
    async componentDidMount() {
        const data = await fetch("https://api.github.com/users/akshaymarch7");
        const jsonData = await data.json();
        console.log(jsonData);
        this.setState({
            userInfo: jsonData
        })
    }

    render() {
        return (
            <div className='user-card'>
                <h1>User Class Component</h1>
                <h2> {this.state.userInfo.name} </h2>
                <h4>Location: {this.state.userInfo.location}</h4>
                <h4>Location: {this.state.userInfo.location}</h4>

            </div>
        );
    }
}

export default UserClass;