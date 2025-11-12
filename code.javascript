   document.addEventListener('DOMContentLoaded', loadHabits);

   const addBtn = document.getElementById('add-btn');
   const habitInput = document.getElementById('habit-input');
   const habitList = document.getElementById('habit-list');

   addBtn.addEventListener('click', addHabit);

   function addHabit() {
       const habitText = habitInput.value.trim();
       if (habitText === '') return;

       const li = document.createElement('li');
       li.innerHTML = `
           <span>${habitText}</span>
           <button class="complete-btn">Complete</button>
           <button class="delete-btn">Delete</button>
       `;
       habitList.appendChild(li);
       habitInput.value = '';

       li.querySelector('.complete-btn').addEventListener('click', () => {
           li.classList.toggle('completed');
           saveHabits();
       });

       li.querySelector('.delete-btn').addEventListener('click', () => {
           li.remove();
           saveHabits();
       });

       saveHabits();
   }

   function saveHabits() {
       const habits = [];
       document.querySelectorAll('#habit-list li').forEach(li => {
           habits.push({
               text: li.querySelector('span').textContent,
               completed: li.classList.contains('completed')
           });
       });
       localStorage.setItem('habits', JSON.stringify(habits));
   }

   function loadHabits() {
       const habits = JSON.parse(localStorage.getItem('habits')) || [];
       habits.forEach(habit => {
           const li = document.createElement('li');
           li.innerHTML = `
               <span>${habit.text}</span>
               <button class="complete-btn">Complete</button>
               <button class="delete-btn">Delete</button>
           `;
           if (habit.completed) li.classList.add('completed');
           habitList.appendChild(li);

           li.querySelector('.complete-btn').addEventListener('click', () => {
               li.classList.toggle('completed');
               saveHabits();
           });

           li.querySelector('.delete-btn').addEventListener('click', () => {
               li.remove();
               saveHabits();
           });
       });
   }
   