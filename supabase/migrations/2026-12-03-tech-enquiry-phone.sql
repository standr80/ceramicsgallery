-- "Book a Call" needs a number to call.
alter table tech_enquiries add column if not exists phone text;
