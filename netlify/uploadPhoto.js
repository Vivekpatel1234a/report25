const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

exports.handler = async (event) => {
  if(event.httpMethod !== 'POST'){
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try{
    const body = JSON.parse(event.body);
    const { image, problemType, coords } = body;

    const uploadRes = await cloudinary.uploader.upload(image, {
      folder: `reports/${problemType}`,
      use_filename: true
    });

    // Optionally, save `coords` in a database

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Uploaded successfully', url: uploadRes.secure_url })
    };
  } catch(err){
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
