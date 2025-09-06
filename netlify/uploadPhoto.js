const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: "dvgh1kmws",
  api_key: "512873477375834",
  api_secret: "bJ5aoy_-szglgPd7p5FEFnNIDVI",
});

exports.handler = async function(event, context) {
  try {
    const body = JSON.parse(event.body);
    const imageData = body.image; // base64 image
    const problemType = body.problemType;
    const coords = body.coords;

    // Upload image
    const uploadResponse = await cloudinary.uploader.upload(imageData, {
      folder: `civic_reports/${problemType}`,
      resource_type: "image"
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Upload successful", url: uploadResponse.secure_url }),
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Upload failed", error: error.message }),
    };
  }
};
