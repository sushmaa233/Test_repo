function login(user, password) {
    for (var i = 0; i < users.length; i++) {
        if (user === users[i].username && password === users[i].password) {
            return "Login Successful";
        }
    }
    return "Invalid Credentials";
}
var users = [
    { username: "admin", password: "1234" },
    { username: "trainer", password: "abcd" }
];
console.log(login("admin", "1234"));
