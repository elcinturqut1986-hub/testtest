// Başqa fayllardan funksiyaları import edirik

// uiUser => istifadəçiləri ekrana çıxaran funksiya
import { uiUser } from './template.js'

// fetchApi => API-dən data gətirən funksiya
import { fetchApi } from './api.js'



// HTML-dəki axtarış inputunu seçirik
// #searchInput id-li input elementi
const searchInput = document.querySelector('#searchInput')



// fetchUser funksiyası
// API-dən user məlumatlarını alır
// və ekrana göstərir
const fetchUser = async () => {

    // fetchApi('users')
    // users endpointindən datanı gətirir
    const users = await fetchApi('users')

    // Gələn user məlumatlarını UI-a göndəririk
    // uiUser funksiyası ekrana render edir
    uiUser(users)
}



// appStart funksiyası
// proqram ilk açılarkən işləyir
const appStart = () => {

    // istifadəçiləri gətir
    fetchUser()
}



// searchInput üçün event əlavə edirik
// istifadəçi klaviaturada düyməyə basanda işləyir
searchInput.addEventListener('keyup', function (e) {

    // Input içində yazılan dəyəri alırıq
    const value = e.target.value

    // Basılan düymənin Enter olub olmadığını yoxlayırıq
    // toLowerCase() => böyük/kiçik hərf problemini aradan qaldırır
    const isEnter = e.key.toString().toLowerCase() === 'enter'


    // Əgər Enter basılıbsa
    if (isEnter) {

        // yenidən istifadəçiləri gətir
        fetchUser()
    }
})



// Proqramı başladırıq
appStart()