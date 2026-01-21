import User from "../Models/User.js";

// getme function
export const getme = async (req, res) => {
  try {
    const user = await User.findOne({ _id: req.user._id }).select("-password");
    res.status(200).json(user);
  } catch (error) {
    console.log(`error in profile controller ${error}`);
    res.status(500).json({ error: "Internal server error!" });
  }
};
//update profile
export const updateProfile = async (req ,res) => {
  try {
    const {username,email,address,mobileNo}=req.body;
    const user = req.user._id;
    const updateuser = await User.findByIdAndUpdate(user,{username,email,address,mobileNo},{ new: true, runValidators: true, select: "-password" });0
    res.status(200).json({ message: "Profile updated successfully" });
    


  } catch (error) {
    console.log(`error in profile update ${error}`);
    res.status(500).json({ error: "Internal server error!" });
    
  }
  
}