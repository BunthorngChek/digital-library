document.getElementById("backBtn").addEventListener("click", function () {
    window.history.back();
});

const tapData = [
{
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ67rakxZQcJ-OcisX3qpURT6-NpY0i3-jrNw&s",
    name: "ពេលព្រឹកដ៏អស្ខារ្យ",
},
{
    image: "https://sakorbookspublishing.com/cdn/shop/files/Screenshot_2026-01-27_at_6.07.20_in_the_evening.png?v=1769512074&width=1200",
    name: "បទប្បញ្ញត្តិទាំង ៤៨​ កសាងអំណាច"
},
{
    image: "https://sakorbookspublishing.com/cdn/shop/files/ATOMIC_HABIT_KHMER_1_2x-100_copy.jpg?v=1769512364&width=500",
    name: "សិល្បះយកឈ្នះចិត្តមនុស្ស",
},
{
    image: "https://sakorbookspublishing.com/cdn/shop/files/Asset32_2x-100.jpg?v=1769513137&width=1200",
    name: "របួសអតីតកាល",  
},
{
    image: "https://books.scholarlibrary.com/web/image/product.template/11587/image_1024?unique=83b0418",
    name: "ភាសាស្នេហ៍",
},

];



const tap = document.getElementById("tap");

for (let index in tapData) {

    tapData.innerHTML += `
        <div class="card">
       
            <img src="${tapData[index].image}" alt="">
            <div class="title">${tapData[index].name}</div>
            
        </div>
    `;
}