
async function getRandomDog(){
 const res = await axios.get('https://dog.ceo/api/breeds/image/random');
 console.log(res.data);
 const img = document.querySelector('#dog');
 img.src = res.data.message;
}

async function getDogByBreed(breed){
  try {
  const url = `https://dog.ceo/api/breed/${breed}/images/random`;
  const res = await axios.get(url);
  const img = document.querySelector('#dog');
  img.src = res.data.message;
  } catch (e) {
    console.error("Error fetching dog by breed:");
    getRandomDog();
  }
}

const form = document.querySelector('#search');
const input = document.querySelector('#btn');
form.addEventListener('submit', function(e){
  e.preventDefault();
  getDogByBreed(input.value);
  input.value = '';
});