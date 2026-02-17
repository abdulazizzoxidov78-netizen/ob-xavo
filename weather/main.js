let btn_serach = document.querySelector('.btn_search')
let city_name = document.querySelectorAll('.city_name')
let temps = document.querySelectorAll('.temp')
let input_city = document.querySelector('.input_city')
let app = document.getElementById('app')
let weekDays = document.querySelectorAll('.week_day')
let timeTexts = document.querySelectorAll('.time_text')

btn_serach.addEventListener('click',()=>{
    const url =`https://weatherapi-com.p.rapidapi.com/current.json?q=${input_city.value}`;
    const options ={
        method:'GET',
        headers: {
            'x-rapidapi-key': 'fb7d03c7bamsh97c5bf3932901f6p16104bjsnc79537f5b39a',
            'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com'
        }
    };

    fetch(url,options)
    .then(res=>res.json())
    .then(data=>{
        console.log(data);

        
        city_name.forEach(el => el.textContent = data.location.name)
        
        temps.forEach(el => el.textContent = data.current.temp_c + '°')

        
        app.setAttribute('data-isday', data.current.is_day)

        
        const localTime = data.location.localtime.replace(' ','T')
        const date = new Date(localTime)

        const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
        weekDays.forEach(el => {
            el.firstChild.textContent = days[date.getDay()] + ' '
        })

        const time =
            date.getHours().toString().padStart(2,'0') + ':' +
            date.getMinutes().toString().padStart(2,'0')

        timeTexts.forEach(el => el.textContent = time)
    })
})

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js")
      .then(reg => {
        console.log("Service Worker ro‘yxatdan o‘tdi");
      })
      .catch(err => {
        console.log("Xatolik:", err);
      });
  });
}