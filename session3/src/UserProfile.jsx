import React from "react";

function UserProfile({ username, followers, profilePic }) {
  return (
    <div style={styles.profileCard}>

      <img 
        src={profilePic} 
        alt="profile"
        style={styles.image}
      />

      <h2>{username}</h2>

      <p>{followers} Followers</p>

    </div>
  );
}


// Default Props
UserProfile.defaultProps = {
  followers: 0,
  profilePic: "https://via.placeholder.com/100"
};


const styles = {

  profileCard: {
    width: "250px",
    padding: "20px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0px 0px 10px gray",
    margin: "20px"
  },

  image:{
    width:"100px",
    height:"100px",
    borderRadius:"50%"
  }

};


export default UserProfile;