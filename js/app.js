// Shared utility functions

function getStudents() {
  return JSON.parse(localStorage.getItem('students')) || [];
}

function saveStudents(students) {
  localStorage.setItem('students', JSON.stringify(students));
}

function formatStatus(status) {
  return status === 'active'    ? 'قيد الدراسة' :
         status === 'completed' ? 'أتم الدراسة' : 'موقف مؤقت';
}

function statusClass(status) {
  return status === 'active'    ? 'pill-active' :
         status === 'completed' ? 'pill-done'   : 'pill-pause';
}
function exportHint(){
  console.log("Manthoor system loaded 🚀");
}
exportHint();