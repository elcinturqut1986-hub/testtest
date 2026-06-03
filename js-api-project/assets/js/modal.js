// Modal elementlərini HTML-dən tapırıq
// querySelector() => səhifədəki elementi seçir

// #modal => ümumi modal konteyneri
const modal = document.querySelector('#modal')

// #modalTitle => modal içindəki başlıq hissəsi
const modalTitle = document.querySelector('#modalTitle')

// #modalBody => modalın əsas məzmun hissəsi
const modalBody = document.querySelector('#modalBody')

// #modalClose => bağlama (X) düyməsi
const modalClose = document.querySelector('#modalClose')


// showModal funksiyası
// Modalı ekranda göstərmək üçün istifadə olunur
// title => modal başlığı
// body  => modal məzmunu
export const showModal = (title, body) => {

    // Başlığı dəyişirik
    modalTitle.innerHTML = title

    // Məzmunu dəyişirik
    modalBody.innerHTML = body

    // hidden class-ını silirik
    // nəticədə modal görünür
    modal.classList.remove('hidden')
}


// hideModal funksiyası
// Modalı gizlədir
export const hideModal = () => {

    // hidden class əlavə olunur
    // CSS-də hidden display:none ola bilər
    modal.classList.add('hidden')
}


// X düyməsinə klik olunanda
// modal bağlanacaq
modalClose.addEventListener('click', () => {

    // hideModal funksiyasını çağırırıq
    hideModal()
})


// Modalın arxa fonuna klik olunanda
// modal bağlansın
modal.addEventListener('click', (e) => {

    // Əgər klik olunan hissə birbaşa modalın özüdirsə
    // (yəni content hissəsi yox, qaranlıq fon)
    if (e.target === modal) {

        // modal bağlanır
        hideModal()
    }
})