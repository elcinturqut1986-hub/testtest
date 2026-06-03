// API-nin əsas ünvanı (base URL)
// Bütün sorğular bu URL üzərindən göndəriləcək
const APU_URL = 'https://jsonplaceholder.typicode.com/'


// fetchApi adlı async funksiya yaradılır
// async => içində await istifadə etməyə imkan verir
// module parametri endpoint adıdır
// məsələn: 'users', 'posts', 'comments' və s.
export const fetchApi = async (module) => {

    // fetch() ilə API-yə sorğu göndərilir
    // APU_URL + module birləşir
    // məsələn:
    // https://jsonplaceholder.typicode.com/users
    const api = await fetch(APU_URL + module)

    
    // Gələn cavab JSON formatına çevrilir
    // api.json() Promise qaytardığı üçün await istifadə olunur
    const res = await api.json()

    
    // Hazır datanı geri qaytarırıq
    return res
}