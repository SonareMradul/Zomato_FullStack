1. npm i multer (express by default frontend se aane wali koi file nhi pdh skta to multer )
2. we will not store data on server but we will store it on csp(cloud service providers)
    ex.  GCP, AWS, dropbox, icloud, googleDrive, onedrive, imagekit(indian), cloudinary
3. here we are using imagekit
4. imagekit aapki file leke aapko ek url deta h uski , us use krke aap access kr skte ho us file ko.
    for that we need all apis from imagekit - url endpoint - public key - private key
5. private key leak ho gyi to aapke imagekit pr koi kitni bhi file upload kr dega and you have to pay for every file
6. generate uuid(universal unique identifier)
7. 2 good features which we are not including but should be is password validation and dao file