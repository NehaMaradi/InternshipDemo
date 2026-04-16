import "./App.css";

function App() {
  return (
    <div className="App">
      <div className="App-header">
        <h1>Welcome to my webpage</h1>
      </div>
      <div className="image-container">
        <img
          src="https://images.pexels.com/photos/31563772/pexels-photo-31563772.jpeg"
          alt="image1"
          className="img"
        />
      </div>
      <p>
        This is my assinment page. I am learning React and this is my first
        project. I am excited to learn more about React and build amazing web
        applications.
      </p>
      <div className="table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Neha</td>
              <td>React Basics</td>
            </tr>
            <tr>
              <td>2</td>
              <td>Keerthana</td>
              <td>Advanced Java</td>
            </tr>
            <tr>
              <td>3</td>
              <td>Samiksha</td>
              <td>Python for Data Science</td>
            </tr>
            <tr>
              <td>4</td>
              <td>Priyanka</td>
              <td>Full Stack Development</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
