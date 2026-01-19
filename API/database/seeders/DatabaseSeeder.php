<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class DatabaseSeeder extends Seeder
{

    use WithoutModelEvents;

    public function run(): void
    {

        //     User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);


        $roles = ['admin', 'politician', 'voter'];
        $permissions = [
            'manage_campaigns', 'register_voters', 'create_rallies', 'send_notifications',
            'manage_parties', 'view_reports'
        ];

        foreach ($permissions as $permission) {
            Permission::create(['name' => $permission]);
        }

        foreach ($roles as $role) {
            Role::create(['name' => $role]);
        }

        $admin = Role::findByName('admin');
        $admin->givePermissionTo($permissions);

        $politician = Role::findByName('politician');
        $politician->givePermissionTo(['manage_campaigns', 'register_voters', 'create_rallies', 'send_notifications']);
    }
}