let movies = [
    {
        name: 'Interstellar',
        price: 350,
        title: 'Фантастика о космосе и времени',
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlktbXIEb-ESsltAiiBaYT7TgTrvr6GCP4jQ&s'
    },
    {
        name: 'Inception',
        price: 300,
        title: 'Сны, слои реальности и экшн',
        imgUrl: 'https://m.media-amazon.com/images/M/MV5BZjhkNjM0ZTMtNGM5MC00ZTQ3LTk3YmYtZTkzYzdiNWE0ZTA2XkEyXkFqcGc@._V1_.jpg'
    },
    {
        name: 'Avatar',
        price: 280,
        title: 'Красивый фантастический мир Пандоры',
        imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMwlOlY8FxygArpLxfTCoBzqfxDhaIco3ruA&s'
    },
    {
        name: 'The Dark Knight',
        price: 320,
        title: 'Легендарный фильм о Бэтмене',
        imgUrl: 'https://m.media-amazon.com/images/S/pv-target-images/e9a43e647b2ca70e75a3c0af046c4dfdcd712380889779cbdc2c57d94ab63902.jpg'
    },
    {
        name: 'Dune',
        price: 360,
        title: 'Эпическая научная фантастика',
        imgUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/Dune_%282021_film%29.jpg/250px-Dune_%282021_film%29.jpg'
    }
];

let filims =document.getElementById('filims')

const render = ()=>{
    movies.forEach (obj =>{
        let div = document.createElement('div')
        div.className='card'

        div.innerHTML=`
        <div class="img block">
            <img id="card_img" src="${obj.imgUrl}" alt="">>
        </div>
        
        <h1 id="title">${obj.name}</h1>
        <p id="price">${obj.price}</p>
        <p id="price">${obj.title}</p>`



        filims.appendChild(div)
 
    })
} 
render()   