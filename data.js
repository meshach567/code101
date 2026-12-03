// Student database (Array of Objects)

export const students = [
    {
        id: 1,
        name: 'Meshach',
        gender: 'Male',
        class: 'SS3',
        scores: {
            mathematics: 85,
            english: 78,
            computer: 92,
        },
    },
    {
        id: 2,
        name: 'John',
        gender: 'Male',
        class: 'SS3',
        scores: {
            mathematics: 65,
            english: 72,
            computer: 60,
        },
    },
    {
        id: 3,
        name: 'Sarah',
        gender: 'Female',
        class: 'SS3',
        scores: {
            mathematics: 95,
            english: 88,
            computer: 98,
        },
    },
    {
        id: 4,
        name: 'David',
        gender: 'Male',
        class: 'SS3',
        scores: {
            mathematics: 40,
            english: 55,
            computer: 45,
        },
    },
    {
        id: 5,
        name: 'Esther',
        gender: 'Female',
        class: 'SS3',
        scores: {
            mathematics: 75,
            english: 80,
            computer: 85,
        },
    },
    {
        id: 6,
        name: 'Daniel',
        gender: 'Male',
        class: 'SS3',
        scores: {
            mathematics: 55,
            english: 62,
            computer: 70,
        },
    },
    {
        id: 7,
        name: 'Grace',
        gender: 'Female',
        class: 'SS3',
        scores: {
            mathematics: 90,
            english: 95,
            computer: 88,
        },
    },
    {
        id: 8,
        name: 'Michael',
        gender: 'Male',
        class: 'SS3',
        scores: {
            mathematics: 48,
            english: 50,
            computer: 58,
        },
    },
    {
        id: 9,
        name: 'Deborah',
        gender: 'Female',
        class: 'SS3',
        scores: {
            mathematics: 82,
            english: 86,
            computer: 90,
        },
    },
    {
        id: 10,
        name: 'Samuel',
        gender: 'Male',
        class: 'SS3',
        scores: {
            mathematics: 70,
            english: 68,
            computer: 75,
        },
    },
];

export const studentss = [
    {
        id: 1,
        name: 'Meshach',
        age: 25,
        course: 'JavaScript',
        score: 85,
    },
    {
        id: 2,
        name: 'John',
        age: 22,
        course: 'Python',
        score: 65,
    },
    {
        id: 3,
        name: 'David',
        age: 24,
        course: 'JavaScript',
        score: 45,
    },
    {
        id: 4,
        name: 'Sarah',
        age: 21,
        course: 'React',
        score: 90,
    },
    {
        id: 5,
        name: 'Esther',
        age: 23,
        course: 'Python',
        score: 75,
    },
];

export const studentsdata = [
    new Student('Meshach', 'JavaScript', 85),
    new Student('John', 'Python', 65),
    new Student('David', 'JavaScript', 45),
    new Student('Sarah', 'React', 90),
    new Student('Esther', 'Python', 75),
];

// Constructor Function
class Student {
    constructor(name, course, score) {
        this.name = name;
        this.course = course;
        this.score = score;

        this.getGrade = function () {
            if (this.score >= 80) {
                return 'Grade A';
            } else if (this.score >= 70) {
                return 'Grade B';
            } else if (this.score >= 60) {
                return 'Grade C';
            } else {
                return 'Grade D';
            }
        };
    }
}
