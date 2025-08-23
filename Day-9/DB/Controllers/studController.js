const fs = require("fs");
const Csv = require('csv-stringify')
const csvtojson = require('csvtojson')
const Country = require('../Models/country')
const City = require('../Models/city')
const State = require('../Models/state')
const Course = require('../Models/course')
// const parse = require('csv-parser')
const Student = require("../Models/student_model");
const { error } = require("console")
// const csvFilePath = 'students_test.csv'

const add = async (req, res) => {
  try {

    const { student_name, email, phone, country_name, state_name, city_name, student_age, course_name } = req.body;

    // Find or create country
    let country = await Country.findOne({ name: country_name });
    if (!country) {
      country = await Country.create({ name: country_name });
    }

    // Find or create state
    let state = await State.findOne({ name: state_name, country: country._id });
    if (!state) {
      state = await State.create({ name: state_name, country: country._id });
    }

    // Find or create city
    let city = await City.findOne({ name: city_name, state: state._id });
    if (!city) {
      city = await City.create({ name: city_name, state: state._id });
    }

    let course = await Course.findOne({ name: course_name});
    if (!course) {
      course = await Course.create({ name: course_name });
    }

    // Create student with ObjectIds automatically
    const student = await Student.create({
      student_name,
      email,
      phone,
      country: country._id,
      state: state._id,
      city: city._id,
      student_age,
      course: course._id
    });

    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

//View student
const view = async (req, res) => {
  const student = await Student.find().populate('country').populate('state').populate('city').populate('course')
  res.json(student)
}

//Update student
const update = async (req, res) => {
  const student = await Student.findOneAndUpdate(
    { student_name: req.params.student_name },
    req.body,
    { new: true }
  )
  res.json(student)
}

//delete student
const deleted = async (req, res) => {
  try {
    const deletedStudent = await Student.findOneAndDelete({
      student_name: req.params.student_name,
    });
    if (!deletedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json({ message: "Student deleted successfully" });
  } catch (error) {
    console.error("Error deleting student:", error);
    res.status(500).json({ message: "Server error" });
  }
};

//search student by name
const search = async (req, res) => {
  const name = req.params.student_name
  const student = await Student.find({ student_name: { $regex: name, $options: 'i' } },);
  res.json(student);
};

//Sorting student by name or age 
const sort = async (req, res) => {
  const sorted = await Student.find({}).sort({ createdAt: -1 });
  res.json(sorted);
};

//count name by course
const count = async (req, res) => {
  const course = await Student.find({}).countDocuments({
    student_course: req.params.student_course,
  });
  res.json(
    `Total number of students in ${req.params.student_course} are : ${course}`
  );
};

//count all
const count_all = async (req, res) => {
  const count = await Student.find({}).countDocuments({});
  res.json(`Total number of students: ${count}`);
};

//export data to students.txt
const exported = async (req, res) => {
  const csvData = await Student.find({}).populate('country', 'name').populate('state', 'name').populate('city', 'name').populate('course', 'name')
  Csv.stringify(csvData, {
    header: true, columns: {
      student_name: 'Name',
      student_age: 'Age',
      student_course: 'Course',
      email: 'Email',
      phone: 'Phone',
      country: 'Country',
      state: 'State',
      city: 'City'

    }
  }, (error, output) => {
    if (error) {
      console.error('Errorr!!')
    }
    fs.writeFile('students.csv', output, "utf-8", (err) => {
      if (err) {
        return res.status(500).send("Failed to Export data!!");
      }
      return res.json({ message: 'File created successfully!!' })
    })
  })
}

const imported = async (req, res) => {
  try {
    const filepath = req.file.path
    const students = await csvtojson().fromFile(filepath)

    for (const student of students) {
      const { name, email, phone, country, state, city, course } = student;

      let countrydata = await Country.findOne({name: country.toLowerCase()})
      if(!countrydata) {
        countrydata = await Country.create({ name: country.toLowerCase() });
      }
 
      let statedata = await State.findOne({name: state?.toLowerCase(), country: countrydata._id})
      if(!statedata) {
        statedata = await State.create({ name: state?.toLowerCase(), country: countrydata._id });
      }

      let citydata = await City.findOne({name: city?.toLowerCase(),state: statedata._id})
      if(!citydata) {
        citydata = await City.create({ name: city?.toLowerCase(),state: statedata._id });
      }
      
      let courseArr = [];
      if (Array.isArray(course)) {
        courseArr = course;
      } 
      else if (typeof course === "string" && course.trim() !== "") {
        courseArr = course.split(",").map(c => c.trim());
      }

      let courseIds = [];
      if (courseArr.length > 0) {
        courseIds = await Promise.all(
          courseArr.map(async (cname) => {
            let coursedata = await Course.findOne({ name: cname.toLowerCase() })
            if (!coursedata) {
              coursedata = await Course.create({ name: cname.toLowerCase() })
            }
            return coursedata._id
          })
        )
      }
      await Student.findOneAndUpdate({ phone }, {
        student_name: name ? name.toLowerCase() : null,
        email: email ? email.toLowerCase() : null,
        phone,
        student_age: 18,
        country: countrydata._id,
        state: statedata._id,
        city: citydata._id,
        course: courseIds.length > 0 ? courseIds[0] : null,
      }, {
        upsert: true, new: true, setDefaultsOnInsert: true
      })
    }

    return res.json({
      message: "user imported successfully" 
    })

  } catch (error) {
    console.error('Error during import')
  }
}
module.exports = {
  add,
  view,
  update,
  deleted,
  search,
  sort,
  count,
  count_all,
  exported,
  imported
};

// //Add student
// const add = async (req, res) => {
//   try {
//     const student = await Student.create(req.body)
//     res.status(201).json(student);
//   } catch (error) {
//     res.status(400).json({ error: "Invalid input" });
//   }
// }

// const addCountry = async (req, res) => {
//   try {
//     const country = await Country.create(req.body)
//     res.status(201).json(country);
//   } catch (error) {
//     res.status(400).json({ error: "Invalid input" });
//   }
// }

// const addState = async (req, res) => {
//   try {
//     const state = await State.create(req.body)
//     res.status(201).json(state);
//   } catch (error) {
//     res.status(400).json({ error: "Invalid input" });
//   }
// }

// const addCity = async (req, res) => {
//   try {
//     const city = await City.create(req.body)
//     res.status(201).json(city);
//   } catch (error) {
//     res.status(400).json({ error: "Invalid input" });
//   }
// }

// const viewCountry = async (req, res) => {
//   const country = await Country.find()
//   res.json(country)
// }

// const viewState = async (req, res) => {
//   const state = await State.find()
//   res.json(state)
// }

// const viewCity = async (req, res) => {
//   const city = await City.find()
//   res.json(city)
// }