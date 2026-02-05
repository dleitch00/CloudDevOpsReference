import {Router} from "express";
import {AppDataSource} from "../data-source.js";
import {Customer} from "../entities/Customer.js";


const router = Router();


router.get('/customers', async(req, res) =>
{
    const customers = await AppDataSource.getRepository(Customer).find();

    res.json(customers);
});

router.get('/customers/:id', async(req, res) =>
{
    const id : number = parseInt(req.params.id);
    console.log(id);
    const customer = await AppDataSource
        .getRepository(Customer)
        .findOneBy({
        customerCode: id
    });

    if (!customer) res.json({ message: `Customer with ID ${id} not found.`})

    else res.json(customer);
});

router.put('/customers/:id', async(req, res) =>
{
    const id : number = parseInt(req.params.id);
    const customerData = req.body;

    const customerRepository = AppDataSource.getRepository(Customer);
    const existingCustomer = await customerRepository.findOneBy({ customerCode: id});
    if(!existingCustomer)
    {
        res.status(404).json({ message: `Customer with id ${id} not found.`});
        return;
    }

    // uses existing customer as the base and overrides ant changes from customerData
    customerRepository.merge(existingCustomer, customerData);
    try
    {
        const updatedCustomer = await customerRepository.save(existingCustomer);
        res.json(updatedCustomer);
    }
    catch (error)
    {
        res.status(500).json({ message: 'Error updating customer.', error });
    }
});

router.post('/customers', async (req, res) =>
{
    const customerData = req.body;
    console.log(customerData);


    const requiredFields = [
        'customerCode',
        'lastName',
        'firstName',
        'areaCode',
        'phoneNumber',
        'balance'
    ];

    if (requiredFields.some(field => customerData[field] == undefined || customerData[field] === null))
    {
        res.status(400).json({message: "Values are required for all attributes except vendor code"});
    }

    const customerRepository = AppDataSource.getRepository(Customer);

    try
    {
        const newCustomer = customerRepository.create(customerData);

        const savedCustomer = await customerRepository.save(newCustomer);

        res.status(201).json(savedCustomer);
    }
    catch (error)
    {
        console.error('Error creating customer', error);
        res.status(500).json({message: 'Failed to create customer', error}); // could contain sensitive information
    }
});

router.delete('/customers/:id', async (req, res) =>
{
   const id = parseInt(req.params.id);

   const customerRepository = AppDataSource.getRepository(Customer);

    const customer = await customerRepository.findOneBy({customerCode: id});

    if (!customer)
    {
        res.status(404).json({ message: `Customer with id ${id} not found` });
        return;
    }

    try
    {
        await customerRepository.remove(customer)

        res.json({ message: `Customer with ID ${id} successfully deleted` });
    }
    catch (error)
    {
        console.error('Error deleting customer', error);
        res.status(500).json({ message: "Failed to delete the customer", error});
    }
});

export default router
