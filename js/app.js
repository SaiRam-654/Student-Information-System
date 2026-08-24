(function () {
  var KEY = "sis-data-v1";
  var SESSION = "sis-session";

  function seed() {
    if (localStorage.getItem(KEY)) return;
    var data = {
      students: [
        { rollno: "120015001", username: "student", password: "demo123", name: "Asha Rao", father: "K Rao", dob: "14/05/1998", email: "asha@demo.edu", tel: "9000000001", address: "Chennai", marks: 82, branch: "IT" },
        { rollno: "120015002", username: "rahul", password: "demo123", name: "Rahul Menon", father: "S Menon", dob: "02/11/1997", email: "rahul@demo.edu", tel: "9000000002", address: "Coimbatore", marks: 74, branch: "CSE" }
      ],
      staff: [
        { idtno: "1001", username: "faculty", password: "demo123", name: "Dr. Meera Iyer", father: "R Iyer", dob: "17/10/1978", email: "meera@demo.edu", tel: "9000000010", address: "Thanjavur", salary: 60000, branch: "IT" }
      ],
      depts: [
        { deptno: 101, cname: "CSE", strength: "501-590" },
        { deptno: 102, cname: "IT", strength: "591-680" },
        { deptno: 103, cname: "MECH", strength: "591-680" },
        { deptno: 104, cname: "ECE", strength: "591-680" }
      ],
      contacts: [],
      admin: { username: "admin", password: "demo123" }
    };
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  function load() {
    seed();
    return JSON.parse(localStorage.getItem(KEY));
  }

  function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  function setSession(session) {
    localStorage.setItem(SESSION, JSON.stringify(session));
  }

  function getSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION) || "null");
    } catch (e) {
      return null;
    }
  }

  function requireRole(roles) {
    var session = getSession();
    if (!session || roles.indexOf(session.role) === -1) {
      alert("Login with the right role first.");
      window.location.href = "index.html";
      return null;
    }
    return session;
  }

  function loginStudent(event) {
    event.preventDefault();
    var user = event.target.username.value.trim();
    var pass = event.target.pwd.value;
    var data = load();
    var found = data.students.filter(function (s) {
      return s.username === user && s.password === pass;
    })[0];
    if (!found) {
      alert("THE PASSWORD YOU ENTERED IS NOT CORRECT");
      return false;
    }
    setSession({ role: "student", username: found.username });
    window.location.href = "student-home.html";
    return false;
  }

  function loginFaculty(event) {
    event.preventDefault();
    var user = event.target.username.value.trim();
    var pass = event.target.pwd.value;
    var data = load();
    var found = data.staff.filter(function (s) {
      return s.username === user && s.password === pass;
    })[0];
    if (!found) {
      alert("THE PASSWORD YOU ENTERED IS NOT CORRECT");
      return false;
    }
    setSession({ role: "faculty", username: found.username });
    window.location.href = "faculty-home.html";
    return false;
  }

  function loginAdmin(event) {
    event.preventDefault();
    var data = load();
    if (event.target.username.value.trim() === data.admin.username && event.target.pwd.value === data.admin.password) {
      setSession({ role: "admin", username: "admin" });
      window.location.href = "admhome.html";
      return false;
    }
    alert("Admin login failed.");
    return false;
  }

  function registerStudent(event) {
    event.preventDefault();
    var form = event.target;
    var data = load();
    if (data.students.some(function (s) { return s.username === form.username.value.trim(); })) {
      alert("Username already exists.");
      return false;
    }
    data.students.push({
      rollno: form.rolno.value.trim(),
      username: form.username.value.trim(),
      password: form.pwd.value,
      name: form.name.value.trim(),
      father: form.fname.value.trim(),
      dob: form.dob.value.trim(),
      email: form.email.value.trim(),
      tel: form.tel.value.trim(),
      address: form.add.value.trim(),
      marks: 0,
      branch: form.coll.value.trim()
    });
    save(data);
    alert("Student registered. Login with that username.");
    window.location.href = "login.html";
    return false;
  }

  function registerFaculty(event) {
    event.preventDefault();
    var form = event.target;
    var data = load();
    if (data.staff.some(function (s) { return s.username === form.username.value.trim(); })) {
      alert("Username already exists.");
      return false;
    }
    data.staff.push({
      idtno: form.idtno.value.trim(),
      username: form.username.value.trim(),
      password: form.pwd.value,
      name: form.name.value.trim(),
      father: form.fname.value.trim(),
      dob: form.dob.value.trim(),
      email: form.email.value.trim(),
      tel: form.tel.value.trim(),
      address: form.add.value.trim(),
      salary: form.sal.value.trim(),
      branch: form.coll.value.trim()
    });
    save(data);
    alert("Faculty registered. Login with that username.");
    window.location.href = "flogin.html";
    return false;
  }

  function sendContact(event) {
    event.preventDefault();
    var data = load();
    data.contacts.push({
      name: event.target.name.value.trim(),
      email: event.target.email.value.trim(),
      message: event.target.message.value.trim(),
      at: new Date().toISOString()
    });
    save(data);
    alert("Message saved in this browser.");
    event.target.reset();
    return false;
  }

  function allotMarks(username, marks) {
    var data = load();
    data.students.forEach(function (s) {
      if (s.username === username) s.marks = Number(marks);
    });
    save(data);
  }

  function deleteStudent(username) {
    var data = load();
    data.students = data.students.filter(function (s) { return s.username !== username; });
    save(data);
  }

  function logout() {
    localStorage.removeItem(SESSION);
    window.location.href = "index.html";
  }

  window.SIS = {
    seed: seed,
    load: load,
    save: save,
    getSession: getSession,
    requireRole: requireRole,
    loginStudent: loginStudent,
    loginFaculty: loginFaculty,
    loginAdmin: loginAdmin,
    registerStudent: registerStudent,
    registerFaculty: registerFaculty,
    sendContact: sendContact,
    allotMarks: allotMarks,
    deleteStudent: deleteStudent,
    logout: logout
  };

  seed();
})();
