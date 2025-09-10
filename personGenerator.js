const GENDER_MALE = 'Мужчина';
const GENDER_FEMALE = 'Женщина';

const personGenerator = {
    // JSON-данные
    surnameJson: `{"count":5,"list":{"id_1":"Иванов","id_2":"Петров","id_3":"Сидоров","id_4":"Кузнецов","id_5":"Смирнов"}}`,
    firstNameMaleJson: `{"count":5,"list":{"id_1":"Александр","id_2":"Максим","id_3":"Дмитрий","id_4":"Иван","id_5":"Николай"}}`,
    firstNameFemaleJson: `{"count":5,"list":{"id_1":"Елена","id_2":"Ольга","id_3":"Мария","id_4":"Анна","id_5":"Наталья"}}`,
    
    // ОТЦЫ (имена)
    fatherNameJson: `{"count":5,"list":{"id_1":"Александр","id_2":"Сергей","id_3":"Виктор","id_4":"Николай","id_5":"Пётр"}}`,

    // Профессии по полу
    professionJson: `{
        "male": ["Инженер", "Программист", "Солдат", "Шахтёр", "Слесарь"],
        "female": ["Учительница", "Медсестра", "Секретарь", "Флорист", "Кассир"]
    }`,

    // Генератор случайного числа
    randomIntNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1) + min);
    },

    // Получить случайное значение из JSON
    randomValue(json) {
        const obj = JSON.parse(json);
        const index = `id_${this.randomIntNumber(1, obj.count)}`;
        return obj.list[index];
    },

    // Генерация пола
    randomGender() {
        return Math.random() < 0.5 ? GENDER_MALE : GENDER_FEMALE;
    },

    // Генерация имени по полу
    randomFirstName(gender) {
        return gender === GENDER_MALE
            ? this.randomValue(this.firstNameMaleJson)
            : this.randomValue(this.firstNameFemaleJson);
    },

    // Генерация фамилии по полу
    randomSurname(gender) {
        let surname = this.randomValue(this.surnameJson);
        if (gender === GENDER_FEMALE) {
            surname += 'а';
        }
        return surname;
    },

    // Генерация отчества по полу
    randomFatherName(gender) {
        const fatherName = this.randomValue(this.fatherNameJson);

        if (gender === GENDER_MALE) {
            if (fatherName.endsWith('й')) {
                return fatherName.slice(0, -1) + 'евич';
            } else if (fatherName.endsWith('а') || fatherName.endsWith('я')) {
                return fatherName.slice(0, -1) + 'ич';
            } else if (fatherName === 'Пётр') {
                return 'Петрович';
            } else {
                return fatherName + 'ович';
            }
        } else {
            if (fatherName.endsWith('й')) {
                return fatherName.slice(0, -1) + 'евна';
            } else if (fatherName.endsWith('а') || fatherName.endsWith('я')) {
                return fatherName.slice(0, -1) + 'ична';
            } else if (fatherName === 'Пётр') {
                return 'Петровна';
            } else {
                return fatherName + 'овна';
            }
        }
    },

    // Генерация профессии по полу
    randomProfession(gender) {
        const professions = JSON.parse(this.professionJson);
        const list = gender === GENDER_MALE ? professions.male : professions.female;
        return list[this.randomIntNumber(0, list.length - 1)];
    },

    // Генерация даты рождения
    randomBirthDate() {
        const year = this.randomIntNumber(1950, 2005);
        const months = [
            { name: 'января', days: 31 },
            { name: 'февраля', days: 28 },
            { name: 'марта', days: 31 },
            { name: 'апреля', days: 30 },
            { name: 'мая', days: 31 },
            { name: 'июня', days: 30 },
            { name: 'июля', days: 31 },
            { name: 'августа', days: 31 },
            { name: 'сентября', days: 30 },
            { name: 'октября', days: 31 },
            { name: 'ноября', days: 30 },
            { name: 'декабря', days: 31 }
        ];
        const month = months[this.randomIntNumber(0, months.length - 1)];
        const day = this.randomIntNumber(1, month.days);
        return `${day} ${month.name} ${year}`;
    },

    // Генерация полного объекта person
    getPerson() {
        const gender = this.randomGender();
        return {
            gender,
            firstName: this.randomFirstName(gender),
            surname: this.randomSurname(gender),
            fatherName: this.randomFatherName(gender),
            birthDate: this.randomBirthDate(),
            profession: this.randomProfession(gender)
        };
    }
};

// Функции для кнопок генерации и очистки

function generatePerson() {
    const person = personGenerator.getPerson();
    document.getElementById('fullName').textContent = `${person.firstName} ${person.fatherName} ${person.surname}`;
    document.getElementById('gender').textContent = person.gender;
    document.getElementById('birthDate').textContent = person.birthDate;
    document.getElementById('profession').textContent = person.profession;
}

function clearPerson() {
    document.getElementById('fullName').textContent = '—';
    document.getElementById('gender').textContent = '—';
    document.getElementById('birthDate').textContent = '—';
    document.getElementById('profession').textContent = '—';
}