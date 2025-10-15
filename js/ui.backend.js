$.widget('ui.backend', {
    // Changer l'URL vers le JSON Server qui tourne sur le port 3001
    apiUrl: 'http://localhost:3001',

    getUsersStats: function () {
        return $.ajax({
            url: this.apiUrl + '/stats',
            type: 'GET',
            dataType: 'json'
        });
    },

    getUsers: function () {
        return $.ajax({
            url: this.apiUrl + '/users',
            type: 'GET',
            dataType: 'json'
        });
    },

    getUser: function (userId) {
        return $.ajax({
            url: this.apiUrl + `/users/${userId}`,
            type: 'GET',
            dataType: 'json'
        });
    },

    addUser: function (user) {
        return $.ajax({
            url: this.apiUrl + '/users',
            type: 'POST',
            dataType: 'json',
            contentType: 'application/json',
            data: JSON.stringify(user)
        });
    },

    updateUser: function (userId, updatedUser) {
        return $.ajax({
            url: this.apiUrl + `/users/${userId}`,
            type: 'PUT',
            dataType: 'json',
            contentType: 'application/json',
            data: JSON.stringify(updatedUser)
        });
    }
});
