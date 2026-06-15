
var menu = ["អានសៀវភៅ", "ស្តាប់សៀវភៅ", "ថ្នាក់ទី៧-១២","វិញ្ញាសារ" , "បាក់ឌុប","វគ្គសិក្សា"];

var item = "";

for (var i = 0 ; i < menu.length ; i++) {
    item +=`
     <li>${menu[i]}</li>
     
     `;
}
     
document.querySelector(".menu").innerHTML = item;
// this is product seaction

const productData = [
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



const products = document.getElementById("products");

for (let index in productData) {

    products.innerHTML += `
        <div class="card">
        <a href="book.html">
            <img src="${productData[index].image}" alt="">
            <div class="title">${productData[index].name}</div>
            </a>
            <button >អានអីឡូវនេះ</button>
        </div>
    `;
}
const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const dots = document.querySelectorAll(".dot");

let index = 0;

function updateSlider() {
    slides.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
}

setInterval(() => {
    index = (index + 1) % images.length;
    updateSlider();
}, 5000);

// this is user seaction//
const profileData = [
    {
        cover: "https://scontent.fpnh10-1.fna.fbcdn.net/v/t39.30808-6/486353158_662584012807729_7021992591969361848_n.jpg?stp=dst-jpg_tt6&cstp=mx940x788&ctp=s940x788&_nc_cat=109&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=CCDUBj3XAOEQ7kNvwEdvz1X&_nc_oc=AdrkXu6i77wJEze9U7jO2ULNn4NbdbFfcTQFLlN0cZw7LrKzYamGDD9EpEQhd4kvLOI&_nc_zt=23&_nc_ht=scontent.fpnh10-1.fna&_nc_gid=NhSQ60zoMQGaj4Zo1hMnKw&_nc_ss=7b289&oh=00_Af8QX9gS2Yjah3DcBJbelnNf1zNGUNfjsA--RAedczfStQ&oe=6A2C9EB6",
        profilepic: "https://scontent.fpnh10-1.fna.fbcdn.net/v/t39.30808-6/425698085_401728488893284_8783221741146505837_n.jpg?stp=dst-jpg_tt6&cstp=mx688x688&ctp=s688x688&_nc_cat=107&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=LfolrzkuhWcQ7kNvwFLCJUa&_nc_oc=Adp6DRyvjZkjAxp7N7oJs0S8tFZ5v6ESSTaTLvp_o9JuY-MHaTrlLKEcsddkLt_DnFI&_nc_zt=23&_nc_ht=scontent.fpnh10-1.fna&_nc_gid=sei4Hx_skCzP0oKBIKhSFA&_nc_ss=7b289&oh=00_Af-h4bc7pvbyz-C2cIAEsoYYvCC7YqMZ6bOP25P7N16SQg&oe=6A2CA072",
        name: "Club Code - ក្លឹបកូដ"
    },
    { 
        cover: "https://www.tourismcambodia.com/img/travelguides/chi-phat.jpg",
        profilepic: "/img/P1040825.JPG",
        name: "Chek Bunthorng"
    },
    { 
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuMUI2qSmOU6AgSAkaB0sReT_dpoIOL-iKRA&s",
        profilepic: "https://dcc.gov.kh/uploads/companies/logo/cdJ5ZYFf6LRREX4KTXmA0nGeL03YKXZpqeRS9sZw.png",
        name: "ANT Technology Center "
    },
    { 
        cover: "https://scontent.fpnh10-1.fna.fbcdn.net/v/t39.30808-6/606836136_122160084746693867_3014416801456457213_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1148&ctp=s960x960&_nc_cat=100&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=ujDYZbwvcwQQ7kNvwFBXnm7&_nc_oc=AdoLTLDr7CyroQ3wJQbH1jQMWSX4y18Bpsw7vMeaHqaj3i0tx5gjHUMGNPq1cyfD8yQ&_nc_zt=23&_nc_ht=scontent.fpnh10-1.fna&_nc_gid=F5T-X7HekhLqchOeerLDWg&_nc_ss=7b289&oh=00_Af_weKhhoCsbvz8l8jRYfou-JxoWGNI3D30ZY5KlNndJRQ&oe=6A2CC362",
        profilepic: "https://scontent.fpnh10-1.fna.fbcdn.net/v/t39.30808-6/471321995_1324554915569643_4926151147786172647_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=106&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=mZvkaPcXOGkQ7kNvwGKdUj3&_nc_oc=AdplzIxqGs0AEsOIY1vhxAispb1BX3H_cAjKTxJDjlXmTCAN4_t5DdGzBUZgFDqeqFY&_nc_zt=23&_nc_ht=scontent.fpnh10-1.fna&_nc_gid=RZHw0WL88EGhCRIsy4EnzQ&_nc_ss=7b289&oh=00_Af_2ayovR42O9j40rrZmulS1eJFk5E5c1Si-OXHfmKqQwg&oe=6A2CEED8",
        name: "Start UP"
    }
];
const user = document.getElementById("user");

for (let index in profileData) {

    user.innerHTML +=`
    <div class="profile">
    <a href="user.html">
        <img src="${profileData[index].cover}" alt="" class="cover">
        <img src="${profileData[index].profilepic}" alt="" class="profilepic">
         <div class="title">${profileData[index].name}</div>
        <div class="btn">
                <button><i class="fa-solid fa-thumbs-up" style="color: rgb(0, 0, 0);"></i>ចូលចិត្ត</button>
                <button><i class="fa-solid fa-circle-info" style="color: rgb(0, 0, 0);"></i>អំពី</button>
       </a>
                </div>

        `;
}

const BookData = [
    {
        title: "ទម្លាប់សេដ្ខីពាន់លាន",
        speaker: "ចេក ប៊ុនថង",
        pic: "https://www.weread.asia/Upload/20220417/8913p91c8p45a8p94d0p03512bb00a28.jpg"
    },
     {
        title: "កសាងឪកាស",
        speaker: "ចេក ប៊ុនថង",
        pic: "https://www.weread.asia/Upload/20220208/030dp0ae2p446apae16pad5acde33ceb.jpg"
    },
    {
        title: "ថាមពលជម្រុញចិត្ត",
        speaker: "ចេក​ ប៊ុនថង",
        pic: "https://www.weread.asia/Upload/20210504/a274p8c72p4eb9pb216p08db4b049b8f.jpg"
    }
    ,
    {
        title: "បើកភ្លើងឬនៅ?",
        speaker: "ចេក ប៊ុនថង",
        pic: "https://www.weread.asia/Upload/20210504/b863p3eb5p4993p81a2p2c1b562c3cef.jpg"
    }
    ,
    {
        title: "ចាប់ផ្តើមពីក្តីស្រមៃ",
        speaker: "ចេក ប៊ុនថង",
        pic: "https://www.weread.asia/Upload/20211215/6b18pac8cp4d4bpb545pfb08970665c4.jpg"
    }
    ,
    {
        title: "ប្រអប់ខ្មៅ",
        speaker: "ចេក ប៊ុនថង",
        pic: "https://www.weread.asia/Upload/20220917/c66cpfbfcp4667p9fb2paecb6c3069ff.jpg"
    }
    ,
    {
        title: "កម្លាំងវិជ្ជមាន",
        speaker: "ចេក ប៊ុនថង",
        pic: "https://www.weread.asia/Upload/20211110/6dd6pd17bp4383p9935p90e44e07b776.jpg"
    }
    ,
    {
        title: "កុំគិតពីដំរីនោះ",
        speaker: "ចេក ប៊ុនថង",
        pic: "https://www.weread.asia/Upload/20220524/7508p2a18p425ep818fp5626605f7239.jpg"
    }
];
const audiobook = document.getElementById("audiobook");
for (let index in BookData) {
    audiobook.innerHTML +=`
    <div class="Book">
    <a href="read.html">
    <img src="${BookData[index].pic}" alt="",class="pic"> 
    <div class="text">
    <div class="title">${BookData[index].title}</div>
    <div class="speaker">${BookData[index].speaker}<i class="fa-solid fa-microphone"></i></div>
    </div>
     <i class="fa-solid fa-circle-play" id="icon1" style="color: rgb(0, 0, 0);"></i>
     </a>

    `;
}

