// import React, { useState } from "react";
// import { bookBaseUrl } from "../axiosinstance";
// import { MdDelete } from "react-icons/md";
// import { FaPen } from "react-icons/fa";

// import { useEffect } from "react";

// function Home() {
//   const [bookForm, setBookForm] = useState({
//     BookName: "",
//     BookTitle: "",
//     Author: "",
//     SellingPrice: "",
//     PublishedDate: "",
//   });

//   const [bookList, setBookList] = useState();
//   const [isUpdating, setIsUpdating] = useState();
  

//   const getAllbookList = async () => {
//     try {
//       const { data } = await bookBaseUrl.get("booklists");
//       setBookList(data?.BookList);
//       console.log("bookList", data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     getAllbookList();
//   }, []);

//   const [books, setBooks] = useState([]);

//   const handleFormChange = (e) => {
//     const { name, value } = e.target;
//     setBookForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async () => {
//     try {
//       if (!isUpdating) {
//         if (
//           !bookForm?.BookName ||
//           !bookForm.BookTitle ||
//           !bookForm.Author ||
//           !bookForm.SellingPrice ||
//           !bookForm.PublishedDate
//         ) {
//           alert("All fields are requried!!!");
//         }
//         const { data } = await bookBaseUrl.post("/addbook", bookForm);
//         if (data?.Success) {
//           alert(data?.Message);
//           setBookForm({
//             BookName: "",
//             BookTitle: "",
//             Author: "",
//             SellingPrice: "",
//             PublishedDate: "",
//           })
//         }else{

//         const { data } = await bookBaseUrl.put("/updatedbook", bookForm);
//         if (data?.Success) {
//           alert(data?.Message);
//           setBookForm({
//             BookName: "",
//             BookTitle: "",
//             Author: "",
//             SellingPrice: "",
//             PublishedDate: "",
//           })
//         }
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       const { data } = await bookBaseUrl.post("deletedbook", {
//         _id: id,
//       });

//       if (data?.Success) {
//         alert(data?.Message);
//         getAllbookList();
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const handleUpdate = async (data) => {
//     try {
//       setBookForm({
//         BookName: data?.BookName,
//         BookTitle: data?.BookTitle,
//         Author: data?.Author,
//         SellingPrice: data?.SellingPrice,
//         PublishedDate: data?.PublishDate,
//       });
//       setIsUpdating(true);
//     } catch (error) {}
//   };

//   console.log("bookForm", bookForm);

//   return (
//     <div className="w-full px-5 min-h-[calc(100vh-60px)]">
//       <div className="w-full grid grid-cols-5 gap-3 my-4">
//         <div className="w-full flex flex-col gap-2">
//           <label htmlFor="BookName">BookName</label>
//           <input
//             type="text"
//             placeholder="Book Name"
//             className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2"
//             name="BookName"
//             value={bookForm.BookName}
//             onChange={handleFormChange}
//           />
//         </div>

//         <div className="w-full flex flex-col gap-2">
//           <label htmlFor="BookTitle">BookTitle</label>
//           <input
//             type="text"
//             placeholder="Book Title"
//             className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2"
//             name="BookTitle"
//             value={bookForm.BookTitle}
//             onChange={handleFormChange}
//           />
//         </div>

//         <div className="w-full flex flex-col gap-2">
//           <label htmlFor="Author">Author</label>
//           <input
//             type="text"
//             placeholder="Author"
//             className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2"
//             name="Author"
//             value={bookForm.Author}
//             onChange={handleFormChange}
//           />
//         </div>

//         <div className="w-full flex flex-col gap-2">
//           <label htmlFor="SellingPrice">Selling Price</label>
//           <input
//             type="number"
//             placeholder="Selling Price"
//             className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2"
//             name="SellingPrice"
//             value={bookForm.SellingPrice}
//             onChange={handleFormChange}
//           />
//         </div>

//         <div className="w-full flex flex-col gap-2">
//           <label htmlFor="PublishDate">Publish Date</label>
//           <input
//             type="date"
//             className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2"
//             name="PublishedDate"
//             value={bookForm.PublishedDate}
//             onChange={handleFormChange}
//           />
//         </div>
//       </div>

//       {/* Submit Button */}
//       <div className="w-full flex justify-end">
//         <button
//           className="bg-gray-700 text-white h-9 w-24 rounded-md cursor-pointer"
//           onClick={handleSubmit}
//         >
//           SUBMIT
//         </button>
//       </div>

//       {/* --- Book Display Table --- */}
//       <div className="w-full mt-10">
//         <div className="w-full overflow-x-auto">
//           <table className="min-w-full bg-white divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Book Name
//                 </th>
//                 <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Book Title
//                 </th>
//                 <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Author
//                 </th>
//                 <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Selling Price
//                 </th>
//                 <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//                   Publish Date
//                 </th>
//                 <th className="tracking-wider px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
//                   Action
//                 </th>
//               </tr>
//             </thead>

//             <tbody className="bg-white divide-y divide-gray-200">
//               {bookList?.map((book, index) => {
//                 return (
//                   <tr key={index} className="hover:bg-gray-100">
//                     <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-900">
//                       {book?.BookName}
//                     </td>
//                     <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-900">
//                       {book?.BookTitle}
//                     </td>
//                     <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-900">
//                       {book?.Author}
//                     </td>
//                     <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-900">
//                       ${book?.SellingPrice}
//                     </td>
//                     <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-900">
//                       {book?.PublishDate}
//                     </td>
//                     <td className="px-6 py-3 whitespace-nowrap">
//                       <div className="w-20 flex justify-center gap-5">
//                         <div
//                           className="h-8 w-8 flex justify-center items-center bg-red-100 text-red-600 rounded text-lg cursor-pointer"
//                           onClick={() => handleDelete(book._id)}
//                         >
//                           <span>
//                             <MdDelete />
//                           </span>
//                         </div>
//                         <div
//                           className="h-8 w-8 flex justify-center items-center bg-green-100 text-green-600 rounded text-lg cursor-pointer"
//                           onClick={() => handleUpdate(book?.)}
//                         >
//                           <span>
//                             <FaPen />
//                           </span>
//                         </div>
//                       </div>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Home;

import React, { useState, useEffect } from "react";
import { bookBaseUrl } from "../axiosinstance";
import { MdDelete } from "react-icons/md";
import { FaPen } from "react-icons/fa";

function Home() {
    const [bookForm, setBookForm] = useState({
        BookName: "",
        BookTitle: "",
        Author: "",
        SellingPrice: "",
        PublishedDate: "", // Key used in form state
    });

    const [bookList, setBookList] = useState([]);
    const [isUpdating, setIsUpdating] = useState(false);
    const [updateId, setUpdateId] = useState(null);

    // Fetches all books from the API
    const getAllbookList = async () => {
        try {
            const { data } = await bookBaseUrl.get("booklists");
            setBookList(data?.BookList || []);
        } catch (error) {
            console.error("Error fetching book list:", error);
        }
    };

    // Effect hook to load data on component mount
    useEffect(() => {
        getAllbookList();
    }, []);

    // Handles input changes in the form fields
    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setBookForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handles form submission (Create or Update)
    const handleSubmit = async () => {
        try {
            // --- 1. Validation Logic ---
            if (
                !bookForm.BookName ||
                !bookForm.BookTitle ||
                !bookForm.Author ||
                !bookForm.SellingPrice ||
                !bookForm.PublishedDate
            ) {
                alert("All fields are required!!!");
                return;
            }

            let response;
            let finalPayload = { ...bookForm };

            if (!isUpdating) {
                // --- 2. CREATE Logic (POST) ---
                response = await bookBaseUrl.post("/addbook", finalPayload);
            } else {
                // --- 3. UPDATE Logic (PUT) ---
                if (!updateId) {
                    alert("Update ID is missing.");
                    return;
                }
                finalPayload._id = updateId; // Attach the stored ID to the payload
                response = await bookBaseUrl.put("/updatedbook", finalPayload);
            }

            // --- 4. Success Handling (Common) ---
            if (response?.data?.Success) {
                alert(response?.data?.Message);
                getAllbookList(); // Refresh the list

                // Clear the form and reset update state
                setBookForm({
                    BookName: "",
                    BookTitle: "",
                    Author: "",
                    SellingPrice: "",
                    PublishedDate: "",
                });

                if (isUpdating) {
                    setIsUpdating(false);
                    setUpdateId(null);
                }
            } else {
                alert(response?.data?.Message || "An operation error occurred.");
            }
        } catch (error) {
            console.error("Submission Error:", error);
            alert("An error occurred during submission. Check console for details.");
        }
    };

    // Handles the delete operation
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this book?")) return;
        try {
            // Ensure your API route is correctly expecting data in the request body (POST)
            const { data } = await bookBaseUrl.post("deletedbook", { _id: id });

            if (data?.Success) {
                alert(data?.Message);
                getAllbookList();
            } else {
                alert(data?.Message || "Failed to delete the book.");
            }
        } catch (error) {
            console.error("Delete Error:", error);
        }
    };

    // Handles setting the form data for updating
    const handleUpdate = (bookData) => {
        try {
            setBookForm({
                BookName: bookData?.BookName || "",
                BookTitle: bookData?.BookTitle || "",
                Author: bookData?.Author || "",
                SellingPrice: bookData?.SellingPrice || "",
                // FIX: Map the PublishedDate correctly. Assuming backend field is PublishDate
                PublishedDate: bookData?.PublishDate || "", 
            });
            setIsUpdating(true);
            setUpdateId(bookData?._id); // Store the unique database ID
        } catch (error) {
            console.error("Error setting update form:", error);
        }
    };

    return (
        <div className="w-full px-5 min-h-[calc(100vh-60px)]">
            <div className="w-full grid grid-cols-5 gap-3 my-4">
                {/* Input Fields */}
                <div className="w-full flex flex-col gap-2">
                    <label htmlFor="BookName">BookName</label>
                    <input
                        type="text"
                        placeholder="Book Name"
                        className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2"
                        name="BookName"
                        value={bookForm.BookName}
                        onChange={handleFormChange}
                    />
                </div>
                {/* ... (Other input fields are correctly set) ... */}
                <div className="w-full flex flex-col gap-2">
                    <label htmlFor="BookTitle">BookTitle</label>
                    <input
                        type="text"
                        placeholder="Book Title"
                        className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2"
                        name="BookTitle"
                        value={bookForm.BookTitle}
                        onChange={handleFormChange}
                    />
                </div>

                <div className="w-full flex flex-col gap-2">
                    <label htmlFor="Author">Author</label>
                    <input
                        type="text"
                        placeholder="Author"
                        className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2"
                        name="Author"
                        value={bookForm.Author}
                        onChange={handleFormChange}
                    />
                </div>

                <div className="w-full flex flex-col gap-2">
                    <label htmlFor="SellingPrice">Selling Price</label>
                    <input
                        type="number"
                        placeholder="Selling Price"
                        className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2"
                        name="SellingPrice"
                        value={bookForm.SellingPrice}
                        onChange={handleFormChange}
                    />
                </div>

                <div className="w-full flex flex-col gap-2">
                    <label htmlFor="PublishDate">Publish Date</label>
                    <input
                        type="date"
                        className="w-full border-2 border-gray-300 text-gray-800 rounded-sm outline-none h-8 px-2"
                        name="PublishedDate"
                        value={bookForm.PublishedDate}
                        onChange={handleFormChange}
                    />
                </div>
            </div>

            {/* Submit Button */}
            <div className="w-full flex justify-end">
                <button
                    className="bg-gray-700 text-white h-9 w-24 rounded-md cursor-pointer hover:bg-gray-800 transition-colors"
                    onClick={handleSubmit}
                >
                    {isUpdating ? 'UPDATE' : 'SUBMIT'}
                </button>
            </div>

            {/* --- Book Display Table --- */}
            <div className="w-full mt-10">
                <div className="w-full overflow-x-auto">
                    <table className="min-w-full bg-white divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Book Name</th>
                                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Book Title</th>
                                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Author</th>
                                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Selling Price</th>
                                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Publish Date</th>
                                <th className="tracking-wider px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Action</th>
                            </tr>
                        </thead>

                        <tbody className="bg-white divide-y divide-gray-200">
                            {bookList?.map((book) => { // Removed 'index' from map arguments
                                return (
                                    // FIX 1: Use the unique ID (book._id) as the key instead of index
                                    <tr key={book._id} className="hover:bg-gray-100"> 
                                        <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-900">
                                            {book?.BookName}
                                        </td>
                                        <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-900">
                                            {book?.BookTitle}
                                        </td>
                                        <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-900">
                                            {book?.Author}
                                        </td>
                                        <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-900">
                                            ${book?.SellingPrice}
                                        </td>
                                        <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-900">
                                            {book?.PublishDate}
                                        </td>
                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <div className="w-20 flex justify-center gap-5">
                                                <div
                                                    className="h-8 w-8 flex justify-center items-center bg-red-100 text-red-600 rounded text-lg cursor-pointer hover:bg-red-200"
                                                    onClick={() => handleDelete(book._id)} // Correctly passes the specific book's ID
                                                >
                                                    <span>
                                                        <MdDelete />
                                                    </span>
                                                </div>
                                                <div
                                                    className="h-8 w-8 flex justify-center items-center bg-green-100 text-green-600 rounded text-lg cursor-pointer hover:bg-green-200"
                                                    onClick={() => handleUpdate(book)} // Correctly passes the specific book object
                                                >
                                                    <span>
                                                        <FaPen />
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Home;