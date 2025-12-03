const uploadImage = async (image) => {
    const formData = new FormData();
    formData.append("file", image);
    formData.append("upload_preset", "mern_product");

    const res = await fetch("https://api.cloudinary.com/v1_1/dz4cfxuft/image/upload", {
        method: "POST",
        body: formData
    });

    return res.json();
};

export default uploadImage;
