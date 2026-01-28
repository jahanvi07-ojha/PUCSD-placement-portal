# placements/management/commands/seed_data.py
from django.core.management.base import BaseCommand
from placements.models import PlacedStudent
from companies.models import Company
from notifications.models import Notification
from tests.models import Test, Question

class Command(BaseCommand):
    help = 'Seed the database with sample placement data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding data...')

        # Placed Students 2025
        PlacedStudent.objects.bulk_create([
            PlacedStudent(name="Aarav Sharma", company="Google", year=2025, package="18 LPA"),
            PlacedStudent(name="Vihaan Patel", company="Microsoft", year=2025, package="16 LPA"),
            PlacedStudent(name="Arjun Singh", company="Amazon", year=2025, package="15 LPA"),
            PlacedStudent(name="Saanvi Mehta", company="Infosys", year=2025, package="8 LPA"),
            PlacedStudent(name="Isha Gupta", company="TCS", year=2025, package="7 LPA"),
            PlacedStudent(name="Rohan Desai", company="Wipro", year=2025, package="7.5 LPA"),
            PlacedStudent(name="Ananya Reddy", company="Accenture", year=2025, package="9 LPA"),
            PlacedStudent(name="Diya Nair", company="Cognizant", year=2025, package="8 LPA"),
            PlacedStudent(name="Krishna Iyer", company="Capgemini", year=2025, package="7 LPA"),
            PlacedStudent(name="Myra Joshi", company="Deloitte", year=2025, package="10 LPA"),
        ])

        # Companies
        Company.objects.bulk_create([
            Company(name="Google", job_description="Software Engineer - Full Stack", salary_offered="18-22 LPA", eligibility_criteria="CGPA > 8.0, Strong CS fundamentals"),
            Company(name="Microsoft", job_description="SDE Intern → Full Time", salary_offered="16-20 LPA", eligibility_criteria="CGPA > 7.5, Coding skills"),
            Company(name="Amazon", job_description="Software Development Engineer", salary_offered="15-18 LPA", eligibility_criteria="CGPA > 7.0"),
            Company(name="Infosys", job_description="System Engineer", salary_offered="8 LPA", eligibility_criteria="CGPA > 6.5"),
            Company(name="TCS", job_description="Ninja/Digital", salary_offered="7-10 LPA", eligibility_criteria="No backlog"),
        ])

        # Notifications
        Notification.objects.bulk_create([
            Notification(title="Google Campus Drive", content="Google is visiting on 15th Jan 2026. Apply before 5th Jan."),
            Notification(title="Mock Test Scheduled", content="Aptitude + Technical mock test on 25th Dec 2025."),
        ])

        # Sample Test
        test = Test.objects.create(title="Aptitude Mock Test - 1")
        Question.objects.bulk_create([
            Question(test=test, text="What is 15% of 200?", option_a="20", option_b="30", option_c="40", option_d="50", correct_option="B"),
            Question(test=test, text="If TRAIN is coded as 12345, how is RAIN?", option_a="1234", option_b="2341", option_c="3412", option_d="4321", correct_option="B"),
        ])

        self.stdout.write(self.style.SUCCESS('Sample data inserted successfully!'))