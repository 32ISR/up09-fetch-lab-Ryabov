const BASE_URL = "https://strapi.kitek-pg.ru"
const API_URL = `${BASE_URL}/api/deadlock-items-srs?populate=*`
const API_TOKEN = "b25be7e413fd079e233ec1c771b32d2f6b209d03954d415f0ca66dc243f53e1a724f084d8b3e0196bc5d8b7564ab5eb068451594abbec6f63bc0084479d64b6341ddef59f4ff61aeddfd14084775b06a7b94e04b8d494cca1a950c801db3a06359b11352464d496faac3587736b2f740867c02c11862eee9bbc17c95b6eb3481"

const statusEl = document.querySelector("#status")
const cardsEl = document.querySelector("#cards")

function createCard(item){
    return `
        <article class="card">
            <img
                class="card__image"
                src="${item.icon}"
                alt="Название" />
            <div class="card__body">
                <h2 class="card__title">${item.itemName}</h2> 
                <p class="card__text">Тип урона: ${item.damageType}</p>
                <p class="card__text">Активный: ${item.isActive ? 'Да' : 'Нет'}</p> 
                <p class="card__text">Описание: ${item.discription}</p>
                <div class="card__footer">
                    <span class="card__price">Категория: ${item.category}</span>
                    <span class="badge badge--yes">В наличии</span>
                </div>
            </div>
        </article>`
}

async function loadDeadlock() {
    try {
        statusEl.textContent = 'Загрузка...'
        const res = await fetch(API_URL, {
            headers: {
                Authorization: `Bearer ${API_TOKEN}`
            },
        })

        if (!res.ok) {
            throw new Error(`Ошибка запроса: ${res.status}`)
        }

        const data = await res.json()

        console.log(data)

        cardsEl.innerHTML = data.data.map(createCard).join('')
    } catch (error) {
        console.error(error)
        statusEl.textContent = `Не улаорсь загрузить данные: ${error.message}`
        statusEl.classList.add('status--error')
    }
}


loadDeadlock()