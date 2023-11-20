$.widget('ui.backend', {
    apiUrl: 'http://127.0.0.1:3000',
    getUsersStats: function () {
        return $.ajax({
            url: this.apiUrl + '/api/users/stats',
            type: 'GET',
            dataType: 'json'
        })
    },

    getUsers: function () {
        return $.ajax({
            url:  this.apiUrl + '/api/users',
            type: 'GET',
            dataType: 'json'
        });
    },

    getUser: function (userId) {
        return $.ajax({
            url:  this.apiUrl + `/api/user/${userId}`,
            type: 'GET',
            dataType: 'json'
        });
    },

    addUser: function (user) {
        return $.ajax({
            url:  this.apiUrl + '/api/user',
            type: 'POST',
            dataType: 'json',
            contentType: 'application/json',
            data: JSON.stringify(user)
        });
    },

    updateUser: function (userId, updatedUser) {
        return $.ajax({
            url:  this.apiUrl + `/api/user/${userId}`,
            type: 'PUT',
            dataType: 'json',
            contentType: 'application/json',
            data: JSON.stringify(updatedUser)
        });
    }
});