// modal.js faylından showModal funksiyasını import edirik
// Bu funksiya modal açmaq üçün istifadə olunur
import { showModal } from './modal.js'



// uiUser funksiyası
// API-dən gələn istifadəçiləri ekrana çıxarır
export const uiUser = (users) => {

    // HTML-də userContainer elementini tapırıq
    const userContainer = document.querySelector('#userContainer')


    // Əvvəlki məlumatları silirik
    // Yeni data gələndə üst-üstə yığılmasın deyə
    userContainer.innerHTML = ''


    // users massivini dövr edirik
    for (let user of users) {

        // İstifadəçinin adını boşluğa görə bölürük
        // "Leanne Graham" => ["Leanne", "Graham"]
        const splitName = user.name.split(' ')

        // Avatar üçün istifadə olunacaq dəyişən
        let name = ''


        // Əgər ad və soyad varsa
        if (splitName[0] && splitName[1])

            // İlk hərfləri götürürük
            // "Leanne Graham" => "LG"
            name = splitName[0][0] + splitName[1][0]



        // HTML daxil edirik
        userContainer.innerHTML += `

            <!-- İstifadəçi kartı -->
            <div 
                data-id="${user.id}" 
                class="flex items-center gap-3 border border-gray-300 p-3 rounded cursor-pointer hover:bg-gray-50"
            >

                <!-- Avatar -->
                <div class="size-[40px] flex items-center justify-center shrink-0 bg-indigo-200 rounded-full border border-indigo-400">
                    ${name}
                </div>

                <!-- İstifadəçi məlumatları -->
                <div>

                    <!-- Ad -->
                    <p class="font-bold">${user.name}</p>

                    <!-- Əlavə məlumat -->
                    <div class="text-xs">

                        <!-- Email -->
                        <span>
                            ${user.email.toString().toLowerCase()}
                        </span>

                        /

                        <!-- Username -->
                        <span>
                            @${user.username.toString().toLowerCase()}
                        </span>

                        <!-- Şəhər -->
                        <span>

                            <span>
                                <i class="fa-solid fa-location-dot"></i>
                            </span>

                            <span>
                                ${user.address.city}
                            </span>

                        </span>

                    </div>
                </div>
            </div>
        `
    }



    // Bütün user kartlarını seçirik
    const userCards = document.querySelectorAll('[data-id]')



    // Hər kart üçün click event əlavə edirik
    userCards.forEach((card) => {

        card.addEventListener('click', () => {

            // Klik olunan kartın id-sini alırıq
            const id = card.getAttribute('data-id')


            // users massivindən həmin useri tapırıq
            const selectedUser = users.find((u) => u.id == id)


            // Modal açırıq
            // Başlıq => istifadəçi adı
            // Body => istifadəçi detalları
            showModal(
                selectedUser.name,
                uiUserDetails(selectedUser)
            )
        })
    })
}




// uiUserDetails funksiyası
// Bir istifadəçinin bütün detallı məlumatlarını göstərir
export const uiUserDetails = (user) => {


    // Göstərəcəyimiz məlumatları massiv şəklində yazırıq
    const items = [

        {
            name: 'Ad Soyad',
            value: user.name
        },

        {
            name: 'İstifadəçi adı',
            value: user.username
        },

        {
            name: 'Email',
            value: user.email
        },

        {
            name: 'Ünvan',
            value: user.address.street
        },

        {
            name: 'Şəhər',
            value: user.address.city
        },

        {
            name: 'Telefon',
            value: user.phone
        },

        {
            name: 'Website',
            value: user.website
        },

        {
            name: 'Şirkət',
            value: user.company.name
        },
    ]


    // HTML yaratmağa başlayırıq
    let html = `<div class="grid grid-cols-3 gap-2">`



    // items massivini dövr edirik
    for (let item of items) {

        html += `

            <!-- Məlumat kartı -->
            <div class="shadow p-2 border border-gray-200 rounded">

                <!-- Başlıq -->
                <p class="font-bold">
                    ${item.name}
                </p>

                <!-- Dəyər -->
                <small>
                    ${item.value}
                </small>

            </div>
        `
    }


    // Grid-i bağlayırıq
    html += `</div>`


    // Hazır HTML qaytarılır
    return html
}