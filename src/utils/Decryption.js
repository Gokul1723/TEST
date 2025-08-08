import CryptoJS from "crypto-js";

export default function Decryption(encryptedData, key, block) {
    try {
        const bytes = CryptoJS.AES.decrypt(encryptedData, key);
        const decryptedText = bytes.toString(CryptoJS.enc.Utf8);

        // Check if decryption was successful
        if (!decryptedText || decryptedText === "") {
            console.error(`Decryption failed: Empty result in ${block}`);
            return;
        }
        // Parse the decrypted data
        const decrypted = JSON.parse(decryptedText);
        return decrypted;
    } catch (error) {
        console.error(`Decryption error - ${block}`, error);
    }
}
