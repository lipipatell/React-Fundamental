import React from "react";


export default function MiniProfile(){

  const profileStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '12px',
    backgroundColor: '#fff',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
  };

  const imageStyle = {
    width: '96px',
    height: '96px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #f0f0f0'
  };

  const infoStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  };

  const titleStyle = {
    margin: 0,
    fontSize: '1.2rem',
    fontWeight: '700'
  };

  const textStyle = {
    margin: 0,
    color: '#555'
  };

  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '200px',
    padding: '20px',
    backgroundColor: '#f5f7fb'
  };

  return (

    <div style={containerStyle}>
      <div style={profileStyle}>

        <img
          src="https://i.pravatar.cc/150"
          alt="Lipi Profile"
          style={imageStyle}
        />

        <div style={infoStyle}>

          <h2 style={titleStyle}>Lipi Patel</h2>

          <p style={textStyle}>
            Frontend Developer | React Learner
          </p>

        </div>

      </div>
    </div>

  );

}


