//Given a string 'text', return its md5 hash equivalent string.
// If 'text' is an empty string, return undefined.
// >>> string_to_md5("Hello world")
// "3e25960a79dbc69b674cd4ec67a72c62"
function string_to_md5(text){

    if (text === "") {
        return undefined;
    }
    const crypto = require('crypto');
    const hash = crypto.createHash('md5').update(text).digest('hex');
    return hash;
}
