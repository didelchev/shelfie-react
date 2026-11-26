import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faWandMagicSparkles,
  faBookOpenReader,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import "./HomeView.css";
import { getAllBooks } from "../../api/books-api";
import BookTemplate from "../../components/book/BookTemplate";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import SpinnerComponent from "../../components/spinner/SpinnerComponent";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";

import screenshot from "../../../public/images/shelfie-catalog-img.png";
import mobileScreenshot from "../../../public/images/mobile-screenshot.png";

const HomePage = () => {
  const [latestBooks, setLatestBooks] = useState([]);
  const { isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const getBooks = async () => {
      try {
        const books = await getAllBooks();
        setLatestBooks(books.slice(-5));
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };
    getBooks();
  }, []);

  return (
    <>
      {isLoading ? (
        <SpinnerComponent customCss={{ marginTop: "45vh" }} />
      ) : (
        <>
        <div className="home-page">
          <Navbar />

          <section className="main-content" data-aos="fade-right">
            <div className="welcome-text">
              <h1>Shelfie</h1>
              <h2>
                Discover Your Next Great Read,
                <br />
                Organize Your Library
              </h2>
              {!isAuthenticated && (
                <div className="action-buttons">
                  <Link to={"/register"}>Sign Up</Link>
                  <Link to={"/login"}>Sign In</Link>
                </div>
              )}
            </div>
            <div className="welcome-image"></div>
          </section>

          <section className="app-info">
            <h3>
              We'll help you <strong>track your reading</strong> and{" "}
              <strong>choose your next book</strong> based on your favorite
              topics and genres.
            </h3>
          </section>

          <section className="discover-books">
            <div className="discover-description">
              <h3>Discover books</h3>
              <p>
                Use our powerful search and filtering tools to effortlessly
                explore thousands of titles.
              </p>
              <p>
                Filter by <strong>genre, rating, or author</strong> to quickly
                connect with the stories and knowledge that perfectly match your
                current mood and literary tastes.
              </p>
            </div>
            <div className="discover-image">
              <img src={screenshot} alt="Shelfie catalog view" />
            </div>
          </section>

          <section className="mobile-books">
            <div className="mobile-image">
              <img src={mobileScreenshot} alt="Shelfie on mobile" />
            </div>
            <div className="mobile-description">
              <h3>Mobile friendly</h3>
              <p>
                Shelfie's <strong>clean</strong> and <strong>responsive</strong> design
                ensures a smooth and enjoyable experience on any mobile device.
              </p>
              <p>Your next great read is always just a tap away.</p>
            </div>
          </section>

          <div className="divider">
            <span>Features</span>
          </div>

          <section
            className="features-grid"
            data-aos="fade"
            data-aos-delay="100"
            data-aos-duration="1000"
          >
            <div className="feature-card">
              <div className="card-icon-wrapper">
                <FontAwesomeIcon icon={faSearch} size="2x" color="white" />
              </div>
              <h3>Powerful Search & Sorting</h3>
              <p>
                Quickly navigate your entire library. Use{" "}
                <strong>intuitive filters</strong> by title, author, or genre,
                and sort your shelves instantly to find the perfect book for
                your current mood.
              </p>
            </div>

            <div className="feature-card">
              <div className="card-icon-wrapper">
                <FontAwesomeIcon icon={faWandMagicSparkles} size="2x" color="white" />
              </div>
              <h3>Tailored Book Recommendations</h3>
              <p>
                Never run out of things to read. Our intelligent engine analyzes
                your ratings and library to suggest your{" "}
                <strong>next favorite titles</strong>, helping you discover
                stories you'll genuinely love.
              </p>
            </div>

            <div className="feature-card">
              <div className="card-icon-wrapper">
                <FontAwesomeIcon icon={faBookOpenReader} size="2x" color="white" />
              </div>
              <h3>Personal Reading Tracker</h3>
              <p>
                Seamlessly monitor your reading journey. Create{" "}
                <strong>custom shelves</strong> like 'Currently Reading' or
                'Want to Read', log your progress, and keep a personal record
                of every book you complete.
              </p>
            </div>
          </section>

          <div className="divider">
            <span>Why Shelfie?</span>
          </div>

          <section
            className="about-app-container"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <div className="about-image">
              <img src="/images/example5.webp" alt="Organized books with Shelfie" />
            </div>
            <div className="about-description">
              <div className="about-text-wrapper">
                <h1>More Than a Bookshelf</h1>
                <p>
                  Shelfie is the ultimate digital home for your reading journey.
                  It's more than a tracker — it's a celebration of every book
                  you've loved and every story you dream of reading.
                </p>
                <p>
                  Whether you're a casual or lifelong book lover, Shelfie keeps
                  you organized and inspired. Add books to personalized shelves,
                  share your thoughts with ratings and comments, and receive
                  recommendations that truly reflect your tastes.
                </p>
              </div>
              <div className="action-buttons">
                <Link to={"/catalog"}>Start Exploring</Link>
              </div>
            </div>
          </section>

          <section
            className="testimonials"
            data-aos="fade"
            data-aos-duration="500"
          >
            <div className="divider">
              <span>What Our Users Say</span>
            </div>
            <div className="testimonials-grid-container">
              <div className="testimonial-item">
                <div className="star-wrapper">
                  <FontAwesomeIcon icon={faStar} className="testimonial-star" />
                  <FontAwesomeIcon icon={faStar} className="testimonial-star" />
                  <FontAwesomeIcon icon={faStar} className="testimonial-star" />
                  <FontAwesomeIcon icon={faStar} className="testimonial-star" />
                  <FontAwesomeIcon icon={faStar} className="testimonial-star empty" />
                </div>
                <blockquote className="testimonial-quote">
                  "I've bounced between spreadsheets, notes apps, and other
                  reading trackers, but nothing felt right until I found
                  Shelfie. The design is calm and thoughtful, and for once, I'm
                  not overwhelmed by features I don't need."
                </blockquote>
                <div className="testimonial-author">
                  <img src="/images/profile-picture2.webp" alt="John Doe" />
                  <h5>John Doe</h5>
                </div>
              </div>

              <div className="testimonial-item">
                <div className="star-wrapper">
                  <FontAwesomeIcon icon={faStar} className="testimonial-star" />
                  <FontAwesomeIcon icon={faStar} className="testimonial-star" />
                  <FontAwesomeIcon icon={faStar} className="testimonial-star" />
                  <FontAwesomeIcon icon={faStar} className="testimonial-star" />
                  <FontAwesomeIcon icon={faStar} className="testimonial-star empty" />
                </div>
                <blockquote className="testimonial-quote">
                  "Shelfie has brought a quiet joy back into my reading life. I
                  used to feel guilty about unread books or half-finished
                  stories, but this app reframes the experience — making it okay
                  to pause, revisit, or simply enjoy a book slowly."
                </blockquote>
                <div className="testimonial-author">
                  <img src="/images/profile-picture4.webp" alt="Jane Smith" />
                  <h5>Jane Smith</h5>
                </div>
              </div>

              <div className="testimonial-item">
                <div className="star-wrapper">
                  <FontAwesomeIcon icon={faStar} className="testimonial-star" />
                  <FontAwesomeIcon icon={faStar} className="testimonial-star" />
                  <FontAwesomeIcon icon={faStar} className="testimonial-star" />
                  <FontAwesomeIcon icon={faStar} className="testimonial-star" />
                  <FontAwesomeIcon icon={faStar} className="testimonial-star" />
                </div>
                <blockquote className="testimonial-quote">
                  "What I love most about Shelfie is how it respects the way
                  each person reads. Some days I fly through a book, others I
                  pause for weeks — and this app doesn't judge. It lets me
                  organize my collection in a way that makes sense to me,
                  whether that's mood-based, seasonal, or something entirely
                  personal."
                </blockquote>
                <div className="testimonial-author">
                  <img src="/images/profile-picture.webp" alt="Alex Johnson" />
                  <h5>Alex Johnson</h5>
                </div>
              </div>
            </div>
          </section>

          <section className="popular-books" data-aos="fade-down">
            <div className="divider">
              <span>Recently Added Books</span>
            </div>
            <div className="popular-books-grid">
              {latestBooks.map((book, index) => (
                <BookTemplate key={index} book={book} />
              ))}
            </div>
          </section>

          <Footer />

        </div>
          
        </>
        
      )}
    </>
  );
};

export default HomePage;
