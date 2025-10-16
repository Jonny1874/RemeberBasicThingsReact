const ProfilePicture = () => {
    
    const imageURL = '/src/assets/COffe.png';
    
    const handleClick = (e) => e.target.style.display = "none";

    return (
        <img  style={{ width: '150px', height: '150px', border: '2px solid red', display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center' }} onClick={(e) => handleClick(e)} src={imageURL} alt="Profile" />

    );
}

export default ProfilePicture;