// service me hum 3rd party websites ka code likhte hain
import ImageKit from "imagekit";
const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});
// file upload using promises
async function uploadFile(file, fileName){
    const result = await imagekit.upload({
        file: file, // required // buffer form content od file
        fileName: fileName, // required
    })
    return result; // Return the URL of the uploaded file
}
export default {
    uploadFile
}