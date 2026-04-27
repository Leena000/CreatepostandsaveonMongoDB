const ImageKit = require('@imagekit/nodejs');

const imageKit = new ImageKit({
    privateKey : process.env.ImageKIT_PRIVATE_KEY,
    publicKey : process.env.ImageKIT_PUBLIC_KEY,
    urlEndpoint : process.env.ImageKIT_URL_ENDPOINT
})

async function uploadFile(buffer){
    const result = await imageKit.files.upload({
        file: buffer.toString('base64'),
        fileName: 'image.jpg'
    })
        return result;
}
module.exports = uploadFile;