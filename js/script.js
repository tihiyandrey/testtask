window.addEventListener('DOMContentLoaded', () => {
  // first example with function
  function collectStudentsByDataAttribute(attr, value) {
    const usersList = users.querySelectorAll(`li[data-${attr}="${value}"]`);
    const students = [];

    usersList.forEach(user => {
      const age = user.getAttribute('data-age');
      const name = user.textContent;
      students.push({ name, age: parseInt(age) || null });
    });

    return students.sort((a, b) => {
      if (a.age === null) return 1;
      if (b.age === null) return -1;
      return a.age - b.age;
    });
  };

  const getStudentsList = collectStudentsByDataAttribute('role', 'student');
  console.log(getStudentsList);
  console.log('Youngest student:', getStudentsList.length ? getStudentsList[0].name : 'No name');

  // second example with class
  class StudentsList {
    constructor(attr) {
      this.students = Array.from(document.querySelectorAll(`li[data-${attr}]`)).map(li => this._parseStudent(li))
    }

    _parseStudent(li) {
      const name = li.textContent.trim();
      const age = li.getAttribute('data-age');
      return { name, age: parseInt(age) || null };
    }

    sortByAge = () => {
      return this.students.sort((a, b) => {
        if (a.age === null) return 1;
        if (b.age === null) return -1;
        return a.age - b.age;
      });
    }

    getYoungestStudentName() {
      const findStudent = this.students.find(student => student.age !== null) || null;
      return findStudent ? findStudent.name : 'No name';
    }
  }

  const studentsList = new StudentsList('role="student"');
  console.log(studentsList.sortByAge());
  console.log('Youngest student:', studentsList.getYoungestStudentName());
});