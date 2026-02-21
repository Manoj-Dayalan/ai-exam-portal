const AWS = require('aws-sdk');

let s3;
function getS3() {
  if (!s3) {
    const endpoint = process.env.S3_ENDPOINT;
    const config = {
      accessKeyId: process.env.S3_ACCESS_KEY,
      secretAccessKey: process.env.S3_SECRET_KEY,
      s3ForcePathStyle: true,
    };
    if (endpoint) config.endpoint = endpoint;
    s3 = new AWS.S3(config);
  }
  return s3;
}

async function uploadBuffer(key, buffer, contentType) {
  const s3c = getS3();
  const params = {
    Bucket: process.env.S3_BUCKET,
    Key: key,
    Body: buffer,
    ContentType: contentType
  };
  await s3c.putObject(params).promise();
  return key;
}

function presignUpload(key, expires = 300) {
  const s3c = getS3();
  return s3c.getSignedUrl('putObject', { Bucket: process.env.S3_BUCKET, Key: key, Expires: expires });
}

module.exports = { uploadBuffer, presignUpload };
