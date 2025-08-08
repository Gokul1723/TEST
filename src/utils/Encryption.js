import CryptoJS from "crypto-js";

export default function Encryption(data, encryptionKey, block) {

    try {
        const encryptData = CryptoJS.AES.encrypt(
            JSON.stringify(data),
            encryptionKey
        ).toString();

        return encryptData;
    } catch (error) {
        console.error(`Encryption error - ${block}`, error);
    }
}
