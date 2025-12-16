class TokenService {

    getLocalRefreshToken() {
        const data = JSON.parse(localStorage.getItem("data"));
        return data?.refreshToken;
    }

    getLocalAccessToken() {
        const data = JSON.parse(localStorage.getItem("data"));
        return data?.accessToken;
    }

    updateLocalAccessToken(token) {
        const data = JSON.parse(localStorage.getItem("data"));
        data.accessToken = token;
        localStorage.setItem("data", JSON.stringify(data));
    }

    removeUser() {
        localStorage.removeItem("data");
    }

}

export default new TokenService();