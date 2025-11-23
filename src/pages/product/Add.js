import React from "react";

const AddProduct = () => {
    return (
        <>
            <div className="card">
                <div className="card-body">
                    <form method="POST" encType="multipart/form-data">
                        <div className="form-group">
                            <label htmlFor="name">Product Name</label>
                            <input type="text" name="name" className="form-control" id="name" placeholder="Enter product name" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="description">Description</label>
                            <textarea name="description" className="form-control" id="description" placeholder="Enter product description" rows="3"></textarea>
                        </div>

                        <div className="form-group">
                            <label htmlFor="image">Product Image</label>
                            <div className="custom-file">
                                <input type="file" className="custom-file-input" name="image" id="image" accept="image/*" />
                                <label className="custom-file-label" htmlFor="image">Choose file</label>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="barcode">Barcode</label>
                            <input type="text" name="barcode" className="form-control" id="barcode" placeholder="Enter product barcode" />
                        </div>

                        <div className="form-group">
                            <label htmlFor="price">Price</label>
                            <input type="number" name="price" className="form-control" id="price" placeholder="Enter product price" step="0.01" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="quantity">Quantity</label>
                            <input type="number" name="quantity" className="form-control" id="quantity" placeholder="Enter product quantity" defaultValue="1" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="status">Status</label>
                            <select name="status" className="form-control" id="status" defaultValue="1">
                                <option value="1">Active</option>
                                <option value="0">Inactive</option>
                            </select>
                        </div>

                        <button className="btn btn-primary" type="submit">Create</button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default AddProduct;