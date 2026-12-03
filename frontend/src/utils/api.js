import { getToken } from "./token";
class Api {
  constructor(options) {
    this._baseUrl = options.baseUrl;
  }
  _getHeaders() {
    return {
      authorization: `Bearer ${getToken()}`,
      "Content-Type": "application/json",
    };
  }

  getUserInfo() {
    return fetch(`${this._baseUrl}/users/me`, {
      headers: this._getHeaders(),
    }).then((res) => {
      if (!res.ok) {
        return Promise.reject(`Error: ${res.status}`);
      }
      return res.json();
    });
  }

  editUserInfo(data) {
    return fetch(`${this._baseUrl}/users/me`, {
      method: "PATCH",
      headers: this._getHeaders(),
      body: JSON.stringify(data),
    }).then((res) => {
      if (!res.ok) return Promise.reject(`Error: ${res.status}`);
      return res.json();
    });
  }

  editAvatar(data) {
    return fetch(`${this._baseUrl}/users/me/avatar`, {
      method: "PATCH",
      headers: this._getHeaders(),
      body: JSON.stringify(data),
    }).then((res) => {
      if (!res.ok) 
        return Promise.reject(`Error: ${res.status}`);
      return res.json();
    });
  }

  getInitialCards() {
    return fetch(`${this._baseUrl}/cards`, {
      headers: this._getHeaders(),
    }).then((res) => {
      if (!res.ok) 
        return Promise.reject(`Error: ${res.status}`);
      return res.json();
    });
  }

  addCard(data) {
    return fetch(`${this._baseUrl}/cards`, {
      method: "POST",
      headers: this._getHeaders(),
      body: JSON.stringify(data),
    }).then((res) => {
      if (!res.ok) 
        return Promise.reject(`Error: ${res.status}`);
      return res.json();
    });
  }

  likeCard(cardId) {
    return fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
      method: "PUT",
      headers: this._getHeaders(),
    }).then((res) => {
      if (!res.ok) 
        return Promise.reject(`Error: ${res.status}`);
      return res.json();
    });
  }

  deleteLikeCard(cardId) {
    return fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
      method: "DELETE",
      headers: this._getHeaders(),
    }).then((res) => {
      if (!res.ok) 
        return Promise.reject(`Error: ${res.status}`);
      return res.json();
    });
  }

  deleteCard(cardId) {
    return fetch(`${this._baseUrl}/cards/${cardId}`, {
      method: "DELETE",
      headers: this._getHeaders(),
    }).then((res) => {
      if (!res.ok) 
        return Promise.reject(`Error: ${res.status}`);
      return res.json();
    });
  }
}


const api = new Api({
  baseUrl: "https://api.euutripelten.chickenkiller.com",
});

export default api;

